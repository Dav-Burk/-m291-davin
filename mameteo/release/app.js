const fallbackPlaces = [
  { id: "baulmes", name: "Baulmes", time: "08:00" },
  { id: "yverdon", name: "Yverdon-les-Bains", time: "17:30" },
  { id: "lausanne", name: "Lausanne", time: "20:00" }
];
let initialPlaces = fallbackPlaces;
try {
  const placesResponse = await fetch("data.json");
  if (!placesResponse.ok) throw new Error("Le catalogue des lieux ne peut pas être chargé.");
  const placesCatalog = await placesResponse.json();
  if (Array.isArray(placesCatalog) && placesCatalog.length >= 20) initialPlaces = placesCatalog;
} catch (error) {
  console.warn("Catalogue JSON indisponible, utilisation des lieux de secours.", error);
}

const storageKey = "mameteo-places-v1";
const alertKey = "mameteo-alerts-v1";
const tripStorageKey = "mameteo-weekly-trips-v1";
const todayTripDefaultKey = `${tripStorageKey}-today-default-v1`;
const weekdays = [
  { id: "monday", label: "Lundi" }, { id: "tuesday", label: "Mardi" },
  { id: "wednesday", label: "Mercredi" }, { id: "thursday", label: "Jeudi" },
  { id: "friday", label: "Vendredi" }, { id: "saturday", label: "Samedi" },
  { id: "sunday", label: "Dimanche" }
];
const todayWeekday = weekdays[(new Date().getDay() + 6) % 7].id;
const alertOptions = [[0, "Désactivé"], [15, "15 min avant"], [30, "30 min avant"], [60, "1 h avant"], [120, "2 h avant"], [180, "3 h avant"]];
const geocodingUrl = "https://geocoding-api.open-meteo.com/v1/search";
const forecastUrl = "https://api.open-meteo.com/v1/forecast";
const hourlyVariables = "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code";
const screens = [...document.querySelectorAll("[data-screen]")];
const placeGrid = document.querySelector("#place-grid");
const routeList = document.querySelector("#route-list");
const notificationSetting = document.querySelector("#notification-setting");
const notificationStatus = document.querySelector("#notification-status");
const placeNameInput = document.querySelector("#new-place-name");
const placeSuggestions = document.querySelector("#place-suggestions");
const placeSearchStatus = document.querySelector("#place-search-status");
const weatherStatus = document.querySelector("#weather-status");
let places = readPlaces();
let selectedPlace = places.find((place) => place.id === "yverdon") || places[0];
const savedTripData = readTripData();
let trips = savedTripData.trips;
let dayAssignments = savedTripData.assignments;
let selectedTripId = dayAssignments[todayWeekday] || trips[0]?.id || null;
let routeEditorState = null;
let tripStorageWarning = savedTripData.warning;
let alertsEnabled = localStorage.getItem(alertKey) === "true";
const alertTimers = new Map();
const weatherByPlace = new Map();
const coordinatesByPlace = new Map();
let weatherRefreshId = 0;
let weatherLastUpdated = null;
let placeSearchTimeout;
let placeSearchRequestId = 0;
let placeSearchController;
let selectedLocation;
let suggestedLocations = [];
let tripMapRenderId = 0;
let tripMapVisible = false;

function readPlaces() {
  try {
    const savedPlaces = JSON.parse(localStorage.getItem(storageKey));
    if (!Array.isArray(savedPlaces)) return initialPlaces.map((place) => ({ ...place, alertMinutes: 60, favorite: false }));
    return savedPlaces.map((place) => {
      const alertMinutes = place.alertMinutes == null ? 60 : Number(place.alertMinutes);
      return {
        id: String(place.id),
        name: String(place.name),
        time: String(place.time),
        alertMinutes: alertOptions.some(([minutes]) => minutes === alertMinutes) ? alertMinutes : 60,
        favorite: place.favorite === true,
        ...(Number.isFinite(place.latitude) && Number.isFinite(place.longitude)
          ? { latitude: place.latitude, longitude: place.longitude }
          : {})
      };
    });
  } catch {
    return initialPlaces.map((place) => ({ ...place, alertMinutes: 60, favorite: false }));
  }
}

function savePlaces() {
  localStorage.setItem(storageKey, JSON.stringify(places));
}

function defaultTripData() {
  return {
    trips: [{ id: "trip-1", name: "trajet1", enabled: true, stops: places.slice(0, 3).map((place) => ({ ...place })) }],
    assignments: Object.fromEntries(weekdays.map(({ id }) => [id, id === todayWeekday ? "trip-1" : null])),
    warning: ""
  };
}

function readTripData() {
  try {
    const saved = JSON.parse(localStorage.getItem(tripStorageKey));
    if (!saved) return defaultTripData();
    if (!Array.isArray(saved.trips) || !saved.assignments || typeof saved.assignments !== "object") {
      return { ...defaultTripData(), warning: "Les trajets sauvegardés sont illisibles. Un trajet de départ a été créé." };
    }

    const validTrips = saved.trips.filter((trip) =>
      trip && typeof trip.id === "string" && typeof trip.name === "string" &&
      Array.isArray(trip.stops) && trip.stops.every((stop) =>
        stop && typeof stop.id === "string" && typeof stop.name === "string" &&
        typeof stop.time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(stop.time))
    ).map((trip) => ({ id: trip.id, name: trip.name, enabled: trip.enabled !== false, stops: trip.stops.map((stop) => ({ ...stop })) }));
    if (validTrips.length === 0) {
      return { ...defaultTripData(), warning: "Aucun trajet valide n’a été trouvé. Un trajet de départ a été créé." };
    }

    const tripIds = new Set(validTrips.map((trip) => trip.id));
    const assignments = Object.fromEntries(weekdays.map(({ id }) => [
      id,
      tripIds.has(saved.assignments[id]) ? saved.assignments[id] : null
    ]));
    let warning = "";
    if (localStorage.getItem(todayTripDefaultKey) !== "true") {
      if (!assignments[todayWeekday]) assignments[todayWeekday] = validTrips[0].id;
      try {
        localStorage.setItem(todayTripDefaultKey, "true");
      } catch (error) {
        warning = `Impossible d’enregistrer le trajet par défaut : ${error.message}`;
      }
    }
    return { trips: validTrips, assignments, warning };
  } catch (error) {
    return { ...defaultTripData(), warning: `Impossible de lire les trajets sauvegardés : ${error.message}` };
  }
}

function saveTripData() {
  try {
    localStorage.setItem(tripStorageKey, JSON.stringify({ trips, assignments: dayAssignments }));
    localStorage.setItem(todayTripDefaultKey, "true");
    tripStorageWarning = "";
    return true;
  } catch (error) {
    tripStorageWarning = `Impossible de sauvegarder les trajets dans ce navigateur : ${error.message}`;
    return false;
  }
}

function currentView() {
  const view = location.hash.slice(1).split("#")[0];
  return screens.some((screen) => screen.dataset.screen === view) ? view : "accueil";
}

function renderView() {
  const view = currentView();
  const activeScreen = screens.find((screen) => !screen.hidden);
  const nextScreen = screens.find((screen) => screen.dataset.screen === view);
  const updateView = () => renderViewContent(view);

  if (!activeScreen || activeScreen === nextScreen) {
    updateView();
    return;
  }

  if (typeof document.startViewTransition === "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    activeScreen.style.viewTransitionName = "active-screen";
    const transition = document.startViewTransition(() => {
      activeScreen.style.viewTransitionName = "none";
      nextScreen.style.viewTransitionName = "active-screen";
      updateView();
    });
    transition.finished.then(
      () => { nextScreen.style.viewTransitionName = "none"; },
      () => { nextScreen.style.viewTransitionName = "none"; }
    );
    return;
  }

  nextScreen.classList.add("is-entering");
  nextScreen.addEventListener("animationend", () => nextScreen.classList.remove("is-entering"), { once: true });
  updateView();
}

function renderViewContent(view) {
  const isOrganizing = view === "organisation";
  screens.forEach((screen) => { screen.hidden = screen.dataset.screen !== view; });
  document.querySelector(".topbar").classList.toggle("is-organizing", isOrganizing);
  document.querySelector(".header-back").hidden = !isOrganizing;
  document.querySelector("#organize-cta").hidden = isOrganizing;
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const active = link.dataset.nav === view || (link.dataset.nav === "lieux" && view === "accueil");
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (view === "precision" || view === "precision-plus") renderDetail();
  if (view === "organisation") {
    renderRoutes();
    renderWeekPlanner();
  }
  if (location.hash === "#lieux") document.querySelector("#lieux").scrollIntoView({ behavior: "smooth" });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

function weatherMarkup(place) {
  const weather = weatherByPlace.get(place.id);
  return `<span class="weather-symbol" aria-hidden="true">${weather?.symbol || "…"}</span>`;
}

function formatWeatherValue(value, suffix = "") {
  return Number.isFinite(value) ? `${Math.round(value)}${suffix}` : "—";
}

function updateWeatherStatus() {
  const states = places.map((place) => weatherByPlace.get(place.id));
  const failures = places.filter((place) => weatherByPlace.get(place.id)?.status === "error");
  const loading = states.some((state) => !state || state.status === "loading");

  if (places.length === 0) {
    weatherStatus.textContent = "Ajoutez un lieu pour afficher les prévisions météo.";
  } else if (loading) {
    weatherStatus.textContent = "Chargement des prévisions météo depuis Open-Meteo…";
  } else if (failures.length > 0) {
    weatherStatus.textContent = `${failures.map((place) => `${place.name} : ${weatherByPlace.get(place.id).error}`).join(" · ")} Vérifiez le lieu ou votre connexion, puis réessayez.`;
  } else {
    const updatedTime = new Intl.DateTimeFormat("fr-CH", { hour: "2-digit", minute: "2-digit" }).format(weatherLastUpdated || new Date());
    weatherStatus.textContent = `Prévisions mises à jour à ${updatedTime}.`;
  }
}

function renderPlaces(filter = "") {
  const matches = places.filter((place) => place.name.toLowerCase().includes(filter.toLowerCase()));
  placeGrid.innerHTML = matches.map((place) => {
    const weather = weatherByPlace.get(place.id);
    const weatherClass = weather?.status === "loaded" ? ` weather-${weather.type}` : "";
    const condition = weather?.status === "loaded" ? weather.condition
      : weather?.status === "error" ? "Météo indisponible" : "Chargement…";
    const temperature = weather?.status === "loaded" ? formatWeatherValue(weather.temperature, "°") : "—";
    const wind = weather?.status === "loaded" ? formatWeatherValue(weather.wind, " km/h") : "—";
    const clouds = weather?.status === "loaded" ? formatWeatherValue(weather.clouds, "%") : "—";
    return `
    <article class="place-row${weatherClass}">
      <a class="place-row-content" href="#precision" data-place="${escapeHtml(place.id)}" aria-label="Afficher toutes les données météo de ${escapeHtml(place.name)}">
      <div class="place-row-info">
      <div class="place-name"><span class="place-time">${place.time}</span><h3>${escapeHtml(place.name)}</h3><span class="place-condition">${weatherMarkup(place)} ${escapeHtml(condition)}</span></div>
      <div class="place-metric"><span>Température</span><strong>${temperature}</strong></div>
      <div class="place-metric"><span>Vent</span><strong>${wind}</strong></div>
      <div class="place-metric"><span>Nuages</span><strong>${clouds}</strong></div>
      </div>
      </a>
    </article>`;
  }).join("");
  document.querySelector("#empty-state").hidden = matches.length > 0;
}

function renderHomeWeather() {
  const select = document.querySelector("#featured-place");
  select.innerHTML = places.map((place) => `<option value="${escapeHtml(place.id)}">${escapeHtml(place.name)}</option>`).join("");
  if (!places.some((place) => place.id === selectedPlace?.id)) selectedPlace = places[0];
  if (!selectedPlace) {
    document.querySelector("#weather-summary").hidden = true;
    document.querySelector("#featured-time").textContent = "";
    updateWeatherStatus();
    return;
  }
  document.querySelector("#weather-summary").hidden = false;
  select.value = selectedPlace.id;
  document.querySelector("#featured-time").textContent = `${selectedPlace.time} · passage habituel`;
  const weather = weatherByPlace.get(selectedPlace.id);
  const isLoaded = weather?.status === "loaded";
  document.querySelector("#summary-temperature").textContent = formatWeatherValue(weather?.temperature, "°");
  document.querySelector("#summary-temperature-hint").textContent = isLoaded ? `Ressenti ${formatWeatherValue(weather.apparentTemperature, "°")}` : "Prévision au passage";
  document.querySelector("#summary-wind").innerHTML = `${formatWeatherValue(weather?.wind)} <small>km/h</small>`;
  document.querySelector("#summary-wind-hint").textContent = isLoaded ? weather.windDirection : "Prévision au passage";
  document.querySelector("#summary-clouds").innerHTML = `${formatWeatherValue(weather?.clouds)}<small>%</small>`;
  document.querySelector("#summary-clouds-hint").textContent = isLoaded ? "Couverture nuageuse" : "Prévision au passage";
  updateWeatherStatus();
}

function renderRoutes() {
  const sortedPlaces = [...places].sort((first, second) =>
    Number(second.favorite) - Number(first.favorite) || first.name.localeCompare(second.name, "fr", { sensitivity: "base" })
  );
  routeList.innerHTML = sortedPlaces.map((place, index) => `
    <li class="route-row" data-route-id="${escapeHtml(place.id)}">
      <span class="route-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="route-name">${escapeHtml(place.name)}</span>
      <span class="route-actions">
        <button class="icon-button favorite-toggle" type="button" data-favorite="${escapeHtml(place.id)}" aria-label="${place.favorite ? "Retirer" : "Ajouter"} ${escapeHtml(place.name)} ${place.favorite ? "des" : "aux"} favoris" aria-pressed="${place.favorite}" title="${place.favorite ? "Retirer des favoris" : "Ajouter aux favoris"}">${place.favorite ? "★" : "☆"}</button>
        <button class="icon-button remove" type="button" data-remove="${escapeHtml(place.id)}" aria-label="Supprimer ${escapeHtml(place.name)}">×</button>
      </span>
    </li>`).join("");
}

function tripForDay() {
  return trips.find((item) => item.id === selectedTripId);
}

function nextTripName() {
  const usedNames = new Set(trips.map((trip) => trip.name.toLocaleLowerCase("fr")));
  let number = 1;
  while (usedNames.has(`trajet${number}`)) number += 1;
  return `trajet${number}`;
}

function renderWeekPlanner() {
  const tripList = document.querySelector("#trip-template-list");
  const trip = tripForDay();
  if (!trip?.enabled) tripMapVisible = false;
  tripList.innerHTML = trips.length ? trips.map((item) => `
    <div class="trip-template-row ${item.id === selectedTripId ? "is-selected" : ""}">
      <button class="trip-template-name" type="button" data-select-trip="${escapeHtml(item.id)}" aria-current="${item.id === selectedTripId ? "true" : "false"}">${escapeHtml(item.name)}</button>
      <button class="trip-template-toggle ${item.enabled ? "is-active" : ""}" type="button" data-toggle-trip="${escapeHtml(item.id)}" aria-pressed="${item.enabled}" aria-label="${item.enabled ? "Désactiver" : "Activer"} le trajet ${escapeHtml(item.name)}">${item.enabled ? "Activé" : "Désactivé"}</button>
    </div>`).join("") : `<p class="day-plan-empty">Aucun trajet enregistré. Créez-en un avec le bouton ci-dessous.</p>`;
  document.querySelector("#day-plan-title").textContent = trip ? `${trip.name}${trip.enabled ? "" : " (désactivé)"}` : "Aucun trajet sélectionné";
  document.querySelector("#day-plan-empty").hidden = Boolean(trip);
  const mapToggle = document.querySelector("#toggle-trip-map");
  mapToggle.disabled = !trip || !trip.enabled;
  mapToggle.setAttribute("aria-expanded", String(tripMapVisible));
  mapToggle.textContent = tripMapVisible ? "Masquer le trajet" : "Afficher le trajet";
  document.querySelector("#trip-map-panel").hidden = !tripMapVisible;
  document.querySelector("#weekly-route-list").hidden = tripMapVisible;
  document.querySelector(".day-route-layout").classList.toggle("has-visible-map", tripMapVisible);
  document.querySelector("#weekly-route-list").innerHTML = trip
    ? trip.stops.map((stop, index) => `
      <li class="weekly-route-row">
        <time class="weekly-route-time">${escapeHtml(stop.time)}</time>
        <span class="weekly-route-marker" aria-hidden="true">${index + 1}</span>
        <strong class="weekly-route-name">${escapeHtml(stop.name)}</strong>
      </li>`).join("")
    : "";
  document.querySelector("#trip-actions").hidden = !trip;
  document.querySelector("#planner-status").textContent = tripStorageWarning;
  renderTripEditor();
  renderTripMap(trip);
}

async function getTripStopCoordinates(stop) {
  const place = places.find(({ id }) => id === stop.id);
  const savedCoordinates = coordinatesByPlace.get(stop.id) ||
    (Number.isFinite(stop.latitude) && Number.isFinite(stop.longitude)
      ? { latitude: stop.latitude, longitude: stop.longitude }
      : null) ||
    (place && Number.isFinite(place.latitude) && Number.isFinite(place.longitude)
      ? { latitude: place.latitude, longitude: place.longitude }
      : null);
  if (savedCoordinates) {
    return { ...savedCoordinates, name: stop.name, id: stop.id };
  }

  const query = new URLSearchParams({ name: stop.name, count: "10", language: "fr", format: "json", countryCode: "CH" });
  const result = await fetchJson(`${geocodingUrl}?${query}`);
  const location = result.results?.find((item) =>
    item.country_code === "CH" && Number.isFinite(item.latitude) && Number.isFinite(item.longitude));
  if (!location) {
    throw new Error(`Impossible de localiser « ${stop.name} » sur la carte.`);
  }
  const coordinates = { latitude: location.latitude, longitude: location.longitude };
  coordinatesByPlace.set(stop.id, coordinates);
  return { ...coordinates, name: stop.name, id: stop.id };
}

function mapPoint(latitude, longitude, zoom) {
  const worldSize = 256 * 2 ** zoom;
  const safeLatitude = Math.max(-85.05112878, Math.min(85.05112878, latitude));
  const sine = Math.sin(safeLatitude * Math.PI / 180);
  return {
    x: (longitude + 180) / 360 * worldSize,
    y: (0.5 - Math.log((1 + sine) / (1 - sine)) / (4 * Math.PI)) * worldSize
  };
}

function mapCoordinates(point, zoom) {
  const worldSize = 256 * 2 ** zoom;
  const longitude = point.x / worldSize * 360 - 180;
  const n = Math.PI - 2 * Math.PI * point.y / worldSize;
  const latitude = 180 / Math.PI * Math.atan(Math.sinh(n));
  return { latitude, longitude };
}

function drawTripMap(mapElement, mapFrame, markerLayer, errorElement, coordinates) {
  const width = mapElement.clientWidth;
  const height = mapElement.clientHeight;
  if (!width || !height) return false;

  const zoomZeroPoints = coordinates.map(({ latitude, longitude }) => mapPoint(latitude, longitude, 0));
  const zeroX = zoomZeroPoints.map(({ x }) => x);
  const zeroY = zoomZeroPoints.map(({ y }) => y);
  const xRange = Math.max(Math.max(...zeroX) - Math.min(...zeroX), 0.000001);
  const yRange = Math.max(Math.max(...zeroY) - Math.min(...zeroY), 0.000001);
  const availableWidth = Math.max(width - 112, 1);
  const availableHeight = Math.max(height - 112, 1);
  const zoom = Math.max(3, Math.min(17, Math.floor(Math.min(
    Math.log2(availableWidth / xRange),
    Math.log2(availableHeight / yRange)
  ))));
  const projected = coordinates.map((stop) => ({ ...stop, ...mapPoint(stop.latitude, stop.longitude, zoom) }));
  const centerX = (Math.min(...projected.map(({ x }) => x)) + Math.max(...projected.map(({ x }) => x))) / 2;
  const centerY = (Math.min(...projected.map(({ y }) => y)) + Math.max(...projected.map(({ y }) => y))) / 2;
  const left = centerX - width / 2;
  const top = centerY - height / 2;
  const northWest = mapCoordinates({ x: left, y: top }, zoom);
  const southEast = mapCoordinates({ x: left + width, y: top + height }, zoom);
  const bounds = [northWest.longitude, southEast.latitude, southEast.longitude, northWest.latitude]
    .map((coordinate) => coordinate.toFixed(6)).join(",");
  mapFrame.src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bounds)}&layer=mapnik`;
  mapFrame.hidden = false;
  errorElement.hidden = true;
  const mapFragment = document.createDocumentFragment();
  projected.forEach((stop) => {
    const weather = stop.weather || weatherByPlace.get(stop.id);
    const icon = weather?.currentSymbol || weather?.symbol || "☁";
    const condition = weather?.currentCondition || weather?.condition || "Météo indisponible";
    const temperature = Number.isFinite(weather?.currentTemperature)
      ? `${Math.round(weather.currentTemperature)} °C`
      : "";
    const marker = document.createElement("a");
    marker.className = "trip-map-marker";
    marker.href = `https://www.openstreetmap.org/?mlat=${stop.latitude}&mlon=${stop.longitude}#map=${zoom}/${stop.latitude}/${stop.longitude}`;
    marker.target = "_blank";
    marker.rel = "noreferrer";
    marker.title = `${stop.name} · ${condition}${temperature ? ` · ${temperature}` : ""}`;
    marker.setAttribute("aria-label", `Ouvrir ${stop.name} sur OpenStreetMap. Météo : ${condition}${temperature ? `, ${temperature}` : ""}.`);
    marker.style.left = `${stop.x - left}px`;
    marker.style.top = `${stop.y - top}px`;
    const iconElement = document.createElement("span");
    iconElement.className = "trip-map-weather-icon";
    iconElement.setAttribute("aria-hidden", "true");
    iconElement.textContent = icon;
    marker.append(iconElement);
    const nameElement = document.createElement("span");
    nameElement.className = "trip-map-marker-name";
    nameElement.textContent = stop.name;
    marker.append(nameElement);
    mapFragment.append(marker);
  });
  markerLayer.replaceChildren(mapFragment);
  return true;
}

async function renderTripMap(trip) {
  const mapElement = document.querySelector("#trip-map");
  const mapFrame = document.querySelector("#trip-map-frame");
  const markerLayer = document.querySelector("#trip-map-markers");
  const errorElement = document.querySelector("#trip-map-error");
  const routeLink = document.querySelector("#trip-map-route");
  const mapStatus = document.querySelector("#trip-map-status");
  const mapCount = document.querySelector("#trip-map-count");
  const requestId = ++tripMapRenderId;
  markerLayer.replaceChildren();
  mapElement.hidden = true;
  mapFrame.hidden = true;
  errorElement.hidden = true;
  routeLink.hidden = true;
  if (trip && !tripMapVisible) return;

  if (!trip) {
    mapCount.textContent = "";
    mapStatus.textContent = "Sélectionnez un trajet pour afficher sa carte.";
    return;
  }
  if (!trip.stops.length) {
    mapCount.textContent = "0 lieu";
    mapStatus.textContent = "Ajoutez des étapes pour afficher le trajet sur la carte.";
    return;
  }

  mapElement.hidden = false;
  mapStatus.textContent = "Localisation des lieux du trajet…";
  try {
    const coordinateResults = await Promise.allSettled(trip.stops.map(async (stop) => {
      const [location, weather] = await Promise.all([
        getTripStopCoordinates(stop),
        getTripStopWeather(stop)
      ]);
      return { ...location, weather };
    }));
    if (requestId !== tripMapRenderId) return;
    const coordinates = coordinateResults
      .filter((result) => result.status === "fulfilled")
      .map((result) => result.value);
    if (!coordinates.length) throw new Error("Aucun lieu du trajet n’a pu être localisé.");
    if (!drawTripMap(mapElement, mapFrame, markerLayer, errorElement, coordinates)) {
      throw new Error("La carte n’a pas de taille disponible.");
    }

    mapCount.textContent = `${coordinates.length} / ${trip.stops.length} lieux localisés`;
    if (coordinates.length === trip.stops.length) {
      const route = coordinates.map(({ latitude, longitude }) => `${latitude},${longitude}`).join(";");
      routeLink.href = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=${encodeURIComponent(route)}`;
      routeLink.hidden = false;
      mapStatus.textContent = "Les points météo sont affichés sur la carte. Les icônes indiquent le temps actuel.";
    } else {
      mapStatus.textContent = "Les points localisés sont affichés. Certains lieux n’ont pas pu être placés sur la carte.";
    }
  } catch (error) {
    if (requestId !== tripMapRenderId) return;
    mapFrame.hidden = true;
    errorElement.textContent = `Carte indisponible : ${error.message}`;
    errorElement.hidden = false;
    mapCount.textContent = "";
    mapStatus.textContent = "Vérifie ta connexion et réessaie d’afficher le trajet.";
  }
}

async function getTripStopWeather(stop) {
  const cached = weatherByPlace.get(stop.id);
  if (cached?.status === "loaded" && cached.currentSymbol) return cached;
  const place = places.find((item) => item.id === stop.id);
  if (!place) return cached;
  try {
    const weather = await fetchPlaceWeather(place);
    weatherByPlace.set(place.id, weather);
    return weather;
  } catch {
    return cached;
  }
}

function renderTripEditor() {
  const editor = document.querySelector("#trip-editor");
  editor.hidden = !routeEditorState;
  if (!routeEditorState) return;

  document.querySelector("#trip-editor-kicker").textContent =
    routeEditorState.mode === "new" ? "NOUVEAU TRAJET" : "MODIFIER LE TRAJET";
  document.querySelector("#trip-editor-name").value = routeEditorState.draft.name;
  const placeOptions = (currentStop) => {
    const catalogHasStop = places.some((place) => place.id === currentStop.id);
    const currentOption = catalogHasStop ? "" :
      `<option value="${escapeHtml(currentStop.id)}" selected>${escapeHtml(currentStop.name)} (trajet)</option>`;
    return `${currentOption}${places.map((place) =>
      `<option value="${escapeHtml(place.id)}" ${place.id === currentStop.id ? "selected" : ""}>${escapeHtml(place.name)}</option>`
    ).join("")}`;
  };
  document.querySelector("#trip-editor-stops").innerHTML = routeEditorState.draft.stops.map((stop, index) => `
    <li class="trip-stop-row">
      <label class="visually-hidden" for="trip-stop-name-${index}">Étape ${index + 1}</label>
      <select id="trip-stop-name-${index}" data-stop-place="${index}" aria-label="Lieu de l’étape ${index + 1}">${placeOptions(stop)}</select>
      <label class="visually-hidden" for="trip-stop-time-${index}">Heure de l’étape ${index + 1}</label>
      <input id="trip-stop-time-${index}" data-stop-time="${index}" type="time" value="${escapeHtml(stop.time)}" aria-label="Heure de passage à ${escapeHtml(stop.name)}" required>
      <span class="trip-stop-actions">
        <button class="icon-button" type="button" data-move-stop="up" data-stop-index="${index}" aria-label="Monter l’étape ${index + 1}" ${index === 0 ? "disabled" : ""}>↑</button>
        <button class="icon-button" type="button" data-move-stop="down" data-stop-index="${index}" aria-label="Descendre l’étape ${index + 1}" ${index === routeEditorState.draft.stops.length - 1 ? "disabled" : ""}>↓</button>
        <button class="icon-button remove" type="button" data-delete-stop="${index}" aria-label="Supprimer l’étape ${index + 1}">×</button>
      </span>
    </li>`).join("");
  const addPlaceSelect = document.querySelector("#trip-stop-place");
  addPlaceSelect.innerHTML = places.length
    ? places.map((place) => `<option value="${escapeHtml(place.id)}">${escapeHtml(place.name)}</option>`).join("")
    : `<option value="">Ajoutez d’abord un lieu disponible</option>`;
  document.querySelector('[data-editor-action="add-stop"]').disabled = places.length === 0;
}

function startTripEditor(mode) {
  const assignedTrip = tripForDay();
  const sourceStops = assignedTrip ? assignedTrip.stops : places;
  const draft = {
    name: mode === "new" ? nextTripName() : assignedTrip.name,
    stops: sourceStops.map((place) => ({ ...place }))
  };
  routeEditorState = {
    mode,
    sourceTripId: mode === "edit" ? assignedTrip.id : null,
    draft
  };
  document.querySelector("#planner-status").textContent = "";
  renderTripEditor();
  document.querySelector("#trip-editor-name").focus();
}

function showTripSaveDialog(mode) {
  const dialog = document.querySelector("#trip-save-dialog");
  const options = document.querySelector("#trip-save-options");
  const days = document.querySelector("#trip-save-days");
  const actions = document.querySelector("#trip-save-actions");
  const status = document.querySelector("#trip-save-status");
  status.textContent = "";
  days.hidden = true;
  options.innerHTML = `<p>Enregistrer « ${escapeHtml(routeEditorState.draft.name)} » dans votre liste de trajets ?</p>`;
  actions.innerHTML = `
    <button class="secondary-button" type="button" data-dialog-cancel>Annuler</button>
    <button class="primary-button" type="button" data-save-mode="new">Enregistrer le trajet</button>`;
  if (!dialog.open) dialog.showModal();
}

function finishTripSave(message) {
  routeEditorState = null;
  document.querySelector("#trip-save-dialog").close();
  renderWeekPlanner();
  document.querySelector("#planner-status").textContent = message;
}

function saveDraftAsNew() {
  const trip = {
    id: `trip-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: routeEditorState.draft.name,
    enabled: true,
    stops: routeEditorState.draft.stops.map((stop) => ({ ...stop }))
  };
  trips.push(trip);
  selectedTripId = trip.id;
  const saved = saveTripData();
  finishTripSave(saved
    ? `« ${trip.name} » a été ajouté à votre liste de trajets.${tripStorageWarning}`
    : tripStorageWarning);
}

function saveDraftToSource() {
  const sourceTrip = trips.find((trip) => trip.id === routeEditorState.sourceTripId);
  if (!sourceTrip) {
    document.querySelector("#trip-save-status").textContent = "Ce trajet n’existe plus. Enregistrez vos changements comme un nouveau trajet.";
    return;
  }
  sourceTrip.name = routeEditorState.draft.name;
  sourceTrip.stops = routeEditorState.draft.stops.map((stop) => ({ ...stop }));
  const saved = saveTripData();
  finishTripSave(saved ? `Le trajet « ${sourceTrip.name} » a été modifié.` : tripStorageWarning);
}

function exportTripJson() {
  const trip = tripForDay();
  if (!trip) return;
  const tripDays = weekdays.filter(({ id }) => dayAssignments[id] === trip.id).map(({ id }) => id);
  const content = JSON.stringify({ format: "mameteo-trip-v1", ...trip, weekdays: tripDays }, null, 2);
  const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${trip.name.toLocaleLowerCase("fr").replace(/[^a-z0-9-]+/g, "-")}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector("#planner-status").textContent = `Le fichier JSON de « ${trip.name} » a été téléchargé.`;
}

function renderDetail() {
  if (!selectedPlace) return;
  const place = selectedPlace;
  const weather = weatherByPlace.get(place.id);
  const isLoaded = weather?.status === "loaded";
  document.querySelector("#detail-kicker").textContent = `VOTRE TRAJET · ${place.time}`;
  document.querySelector("#detail-title").textContent = place.name;
  document.querySelector("#detail-description").textContent = isLoaded
    ? `Prévisions à ${place.time} : ${weather.condition.toLowerCase()} · ${weather.dateLabel}.`
    : weather?.status === "error" ? weather.error : "Chargement des prévisions météo…";
  document.querySelector("#detail-symbol").textContent = weather?.symbol || "…";
  document.querySelector("#detail-temperature-value").textContent = formatWeatherValue(weather?.temperature, "°");
  document.querySelector("#detail-condition").textContent = isLoaded ? weather.condition : "—";
  document.querySelector("#temperature-symbol").textContent = weather?.symbol || "…";
  document.querySelector("#measure-temperature-value").textContent = formatWeatherValue(weather?.temperature, "°");
  document.querySelector("#measure-condition").textContent = isLoaded ? weather.condition : "—";
  document.querySelector("#fact-feels-like").textContent = formatWeatherValue(weather?.apparentTemperature, "°");
  document.querySelector("#temperature-advice").textContent = isLoaded
    ? Number.isFinite(weather.temperature)
      ? weather.temperature < 10 ? "Une veste chaude sera utile." : "Une veste légère suffira."
      : "Température ressentie indisponible."
    : "Conseil disponible avec les prévisions.";
  document.querySelector("#fact-wind").innerHTML = `${formatWeatherValue(weather?.wind)} <small>km/h</small>`;
  document.querySelector("#wind-direction").textContent = isLoaded ? weather.windDirection : "—";
  document.querySelector("#wind-gusts").textContent = formatWeatherValue(weather?.gusts, " km/h");
  document.querySelector("#wind-advice").textContent = isLoaded
    ? Number.isFinite(weather.wind)
      ? weather.wind > 16 ? "Une couche coupe-vent sera utile." : "Le vent restera modéré."
      : "Vitesse du vent indisponible."
    : "Conseil disponible avec les prévisions.";
  document.querySelector("#fact-clouds").textContent = formatWeatherValue(weather?.clouds, " %");
  document.querySelector("#fact-humidity").textContent = formatWeatherValue(weather?.humidity, " %");
  document.querySelector("#fact-precipitation").textContent = formatWeatherValue(weather?.precipitation, " %");
  document.querySelector("#cloud-cover-fill").style.width = isLoaded && Number.isFinite(weather.clouds) ? `${weather.clouds}%` : "0%";
  document.querySelector("#forecast-location").textContent = isLoaded ? `${place.name} · ${weather.dateLabel}` : place.name;
  renderForecast(weather);
}

function renderForecast(weather) {
  const forecastStrip = document.querySelector("#forecast-strip");
  if (weather?.status !== "loaded") {
    forecastStrip.innerHTML = `<p class="forecast-message">${weather?.status === "error" ? escapeHtml(weather.error) : "Chargement des prévisions météo…"}</p>`;
    return;
  }
  forecastStrip.innerHTML = weather.hours.map((hour) => `
    <div class="forecast-hour ${hour.isArrival ? "is-arrival" : ""}">
      <time>${hour.time}</time><span class="weather-symbol" aria-hidden="true">${hour.symbol}</span>
      <strong>${formatWeatherValue(hour.temperature, "°")}</strong><small>${escapeHtml(hour.condition)}</small>
    </div>`).join("");
}

function describeWeatherCode(code) {
  const conditions = {
    0: ["Ensoleillé", "☀"], 1: ["Peu nuageux", "🌤"], 2: ["Partiellement nuageux", "⛅"], 3: ["Couvert", "☁"],
    45: ["Brouillard", "🌫"], 48: ["Brouillard givrant", "🌫"],
    51: ["Bruine légère", "🌦"], 53: ["Bruine", "🌦"], 55: ["Bruine dense", "🌧"], 56: ["Bruine verglaçante", "🌧"], 57: ["Bruine verglaçante dense", "🌧"],
    61: ["Pluie faible", "🌧"], 63: ["Pluie", "🌧"], 65: ["Pluie forte", "🌧"], 66: ["Pluie verglaçante", "🌧"], 67: ["Pluie verglaçante forte", "🌧"],
    71: ["Neige faible", "❄"], 73: ["Neige", "❄"], 75: ["Neige forte", "❄"], 77: ["Grains de neige", "❄"],
    80: ["Averses faibles", "🌦"], 81: ["Averses", "🌧"], 82: ["Averses fortes", "🌧"], 85: ["Averses de neige", "🌨"], 86: ["Averses de neige fortes", "🌨"],
    95: ["Orage", "⛈"], 96: ["Orage et grêle", "⛈"], 99: ["Orage et forte grêle", "⛈"]
  };
  return conditions[code] || ["Conditions variables", "☁"];
}

function classifyWeatherCode(code) {
  if (code === 0) return "sunny";
  if ([1, 2].includes(code)) return "cloud-light";
  if (code === 3 || [95, 96, 99].includes(code)) return "cloud-dark";
  if ([45, 48].includes(code)) return "fog";
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "rain";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "snow";
  return "cloud-light";
}

function describeWindDirection(degrees) {
  if (!Number.isFinite(degrees)) return "—";
  const directions = ["Nord", "Nord-est", "Est", "Sud-est", "Sud", "Sud-ouest", "Ouest", "Nord-ouest"];
  return directions[Math.round(degrees / 45) % directions.length];
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.reason || `Le service météo a répondu avec l’erreur ${response.status}.`);
  return result;
}

function locationDescription(location) {
  return [location.admin1, location.country].filter(Boolean).join(", ");
}

function hidePlaceSuggestions() {
  placeSuggestions.hidden = true;
  placeNameInput.setAttribute("aria-expanded", "false");
}

function renderPlaceSuggestions(locations) {
  suggestedLocations = locations;
  placeSuggestions.replaceChildren();
  locations.forEach((location, index) => {
    const item = document.createElement("li");
    const name = document.createElement("strong");
    const description = document.createElement("span");
    item.className = "place-suggestion";
    item.id = `place-suggestion-${index}`;
    item.setAttribute("role", "option");
    item.setAttribute("aria-selected", "false");
    item.tabIndex = -1;
    item.dataset.locationIndex = String(index);
    name.textContent = location.name;
    description.textContent = locationDescription(location);
    item.append(name, description);
    placeSuggestions.append(item);
  });
  placeSuggestions.hidden = locations.length === 0;
  placeNameInput.setAttribute("aria-expanded", String(locations.length > 0));
}

async function searchPlaces(query, requestId, signal) {
  const params = new URLSearchParams({ name: query, count: "8", language: "fr", format: "json", countryCode: "CH" });
  const result = await fetchJson(`${geocodingUrl}?${params}`, { signal });
  if (requestId !== placeSearchRequestId) return;
  const locations = (result.results || []).filter((location) =>
    location.country_code === "CH" && Number.isFinite(location.latitude) && Number.isFinite(location.longitude));
  renderPlaceSuggestions(locations);
  placeSearchStatus.textContent = locations.length
    ? `${locations.length} suggestions. Choisissez le lieu correspondant.`
    : "Aucun lieu trouvé. Essayez un autre nom.";
}

async function fetchPlaceWeather(place) {
  let coordinates = coordinatesByPlace.get(place.id);
  if (!coordinates && Number.isFinite(place.latitude) && Number.isFinite(place.longitude)) {
    coordinates = { latitude: place.latitude, longitude: place.longitude };
  }
  if (!coordinates) {
    const geocodingQuery = new URLSearchParams({ name: place.name, count: "10", language: "fr", format: "json", countryCode: "CH" });
    const geocodingResult = await fetchJson(`${geocodingUrl}?${geocodingQuery}`);
    const location = geocodingResult.results?.find((result) => result.country_code === "CH");
    if (!location) throw new Error(`Lieu suisse introuvable : « ${place.name} ».`);
    coordinates = { latitude: location.latitude, longitude: location.longitude };
    coordinatesByPlace.set(place.id, coordinates);
  }

  const forecastQuery = new URLSearchParams({
    latitude: String(coordinates.latitude),
    longitude: String(coordinates.longitude),
    current: "weather_code,temperature_2m",
    hourly: hourlyVariables,
    forecast_days: "7",
    timezone: "auto",
    wind_speed_unit: "kmh"
  });
  const result = await fetchJson(`${forecastUrl}?${forecastQuery}`);
  const hourly = result.hourly;
  if (!Array.isArray(hourly?.time) || !hourly.time.length) throw new Error("Le service n’a renvoyé aucune prévision horaire.");

  const timezone = result.timezone || "Europe/Zurich";
  const now = new Date();
  const dateParts = new Intl.DateTimeFormat("en", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(now);
  const datePart = (type) => dateParts.find((part) => part.type === type).value;
  let targetDate = `${datePart("year")}-${datePart("month")}-${datePart("day")}`;
  const localTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone, hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).format(now);
  if (place.time <= localTime) {
    const tomorrow = new Date(`${targetDate}T12:00:00Z`);
    tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);
    targetDate = tomorrow.toISOString().slice(0, 10);
  }

  const targetTimestamp = Date.parse(`${targetDate}T${place.time}:00Z`);
  let arrivalIndex = -1;
  let smallestDifference = Infinity;
  hourly.time.forEach((time, index) => {
    const difference = Math.abs(Date.parse(`${time}:00Z`) - targetTimestamp);
    if (difference < smallestDifference) {
      smallestDifference = difference;
      arrivalIndex = index;
    }
  });
  if (arrivalIndex < 0 || smallestDifference > 60 * 60 * 1000) {
    throw new Error(`Aucune prévision horaire n’est disponible autour de ${place.time}.`);
  }

  const valueAt = (key, index = arrivalIndex) => {
    const value = hourly[key]?.[index];
    return Number.isFinite(value) ? value : null;
  };
  const weatherCode = valueAt("weather_code");
  const [condition, symbol] = describeWeatherCode(weatherCode);
  const [currentCondition, currentSymbol] = describeWeatherCode(result.current?.weather_code);
  const dateLabel = new Intl.DateTimeFormat("fr-CH", {
    weekday: "long", day: "numeric", month: "long", timeZone: "UTC"
  }).format(new Date(`${targetDate}T12:00:00Z`));
  const firstHourIndex = Math.max(0, arrivalIndex - 2);
  const hours = hourly.time.slice(firstHourIndex, firstHourIndex + 6).map((time, offset) => {
    const index = firstHourIndex + offset;
    const [hourCondition, hourSymbol] = describeWeatherCode(valueAt("weather_code", index));
    return {
      time: time.slice(-5),
      temperature: valueAt("temperature_2m", index),
      condition: hourCondition,
      symbol: hourSymbol,
      isArrival: index === arrivalIndex
    };
  });

  return {
    status: "loaded",
    temperature: valueAt("temperature_2m"),
    apparentTemperature: valueAt("apparent_temperature"),
    condition,
    symbol,
    currentCondition,
    currentSymbol,
    currentTemperature: Number.isFinite(result.current?.temperature_2m) ? result.current.temperature_2m : null,
    type: classifyWeatherCode(weatherCode),
    wind: valueAt("wind_speed_10m"),
    windDirection: describeWindDirection(valueAt("wind_direction_10m")),
    gusts: valueAt("wind_gusts_10m"),
    clouds: valueAt("cloud_cover"),
    humidity: valueAt("relative_humidity_2m"),
    precipitation: valueAt("precipitation_probability"),
    dateLabel,
    hours
  };
}

async function refreshWeather() {
  const requestId = ++weatherRefreshId;
  places.forEach((place) => weatherByPlace.set(place.id, { status: "loading" }));
  renderPlaces(document.querySelector("#place-search").value);
  renderHomeWeather();
  if (selectedPlace && currentView() === "precision") renderDetail();
  if (selectedPlace && currentView() === "precision-plus") renderForecast(weatherByPlace.get(selectedPlace.id));
  updateWeatherStatus();

  await Promise.all(places.map(async (place) => {
    try {
      const weather = await fetchPlaceWeather(place);
      if (requestId !== weatherRefreshId || !places.some((item) => item.id === place.id)) return;
      weatherByPlace.set(place.id, weather);
    } catch (error) {
      if (requestId !== weatherRefreshId || !places.some((item) => item.id === place.id)) return;
      weatherByPlace.set(place.id, {
        status: "error",
        error: error instanceof Error ? error.message : "Erreur inconnue lors du chargement des prévisions."
      });
    }
    renderPlaces(document.querySelector("#place-search").value);
    renderHomeWeather();
    if (selectedPlace && currentView() === "precision") renderDetail();
    if (selectedPlace && currentView() === "precision-plus") renderForecast(weatherByPlace.get(selectedPlace.id));
  }));
  if (requestId === weatherRefreshId) {
    weatherLastUpdated = new Date();
    updateWeatherStatus();
    if (tripMapVisible && currentView() === "organisation") renderWeekPlanner();
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function selectPlace(id) {
  const place = places.find((item) => item.id === id);
  if (place) selectedPlace = place;
}

document.addEventListener("click", (event) => {
  const placeLink = event.target.closest("[data-place]");
  if (placeLink) {
    selectPlace(placeLink.dataset.place);
  }

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const place = places.find((item) => item.id === favoriteButton.dataset.favorite);
    if (place) {
      place.favorite = !place.favorite;
      savePlaces();
      renderRoutes();
      [...routeList.querySelectorAll("[data-favorite]")]
        .find((button) => button.dataset.favorite === place.id)?.focus();
    }
    return;
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    const removedId = removeButton.dataset.remove;
    places = places.filter((place) => place.id !== removedId);
    weatherByPlace.delete(removedId);
    coordinatesByPlace.delete(removedId);
    savePlaces();
    renderPlaces(document.querySelector("#place-search").value);
    renderHomeWeather();
    renderRoutes();
    scheduleAlerts();
  }

});

document.querySelector("#trip-template-list").addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-toggle-trip]");
  if (toggle) {
    const trip = trips.find((item) => item.id === toggle.dataset.toggleTrip);
    if (!trip) return;
    trip.enabled = !trip.enabled;
    saveTripData();
    renderWeekPlanner();
    document.querySelector("#planner-status").textContent = `« ${trip.name} » est ${trip.enabled ? "activé" : "désactivé"}.`;
    return;
  }
  const select = event.target.closest("[data-select-trip]");
  if (!select || select.dataset.selectTrip === selectedTripId) return;
  if (routeEditorState && !window.confirm("Les changements non enregistrés seront perdus. Changer de trajet ?")) return;
  routeEditorState = null;
  selectedTripId = select.dataset.selectTrip;
  renderWeekPlanner();
});

document.querySelector("#toggle-trip-map").addEventListener("click", () => {
  if (!tripForDay()) return;
  tripMapVisible = !tripMapVisible;
  renderWeekPlanner();
});

document.addEventListener("click", (event) => {
  const tripAction = event.target.closest("[data-trip-action]");
  if (tripAction) {
    if (tripAction.dataset.tripAction === "edit") startTripEditor("edit");
    if (tripAction.dataset.tripAction === "new") startTripEditor("new");
    if (tripAction.dataset.tripAction === "export") exportTripJson();
    return;
  }

  const editorAction = event.target.closest("[data-editor-action]");
  if (editorAction) {
    if (editorAction.dataset.editorAction === "cancel") {
      routeEditorState = null;
      renderWeekPlanner();
    } else {
      const place = places.find((item) => item.id === document.querySelector("#trip-stop-place").value);
      const time = document.querySelector("#trip-stop-time").value;
      if (!place || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
        document.querySelector("#planner-status").textContent = "Choisissez un lieu disponible et une heure valide.";
        return;
      }
      routeEditorState.draft.stops.push({ ...place, time });
      renderTripEditor();
      document.querySelector("#planner-status").textContent = "";
    }
    return;
  }

  const deleteStop = event.target.closest("[data-delete-stop]");
  if (deleteStop && routeEditorState) {
    routeEditorState.draft.stops.splice(Number(deleteStop.dataset.deleteStop), 1);
    renderTripEditor();
    return;
  }

  const moveStop = event.target.closest("[data-move-stop]");
  if (moveStop && routeEditorState) {
    const index = Number(moveStop.dataset.stopIndex);
    const target = moveStop.dataset.moveStop === "up" ? index - 1 : index + 1;
    if (target >= 0 && target < routeEditorState.draft.stops.length) {
      [routeEditorState.draft.stops[index], routeEditorState.draft.stops[target]] =
        [routeEditorState.draft.stops[target], routeEditorState.draft.stops[index]];
      renderTripEditor();
    }
    return;
  }

  if (event.target.closest("[data-dialog-cancel]")) {
    document.querySelector("#trip-save-dialog").close();
    return;
  }

  const saveMode = event.target.closest("[data-save-mode]");
  if (!saveMode || !routeEditorState) return;
  if (saveMode.dataset.saveMode === "update") {
    saveDraftToSource();
  } else if (saveMode.dataset.saveMode === "copy") {
    const sourceTrip = trips.find((trip) => trip.id === routeEditorState.sourceTripId);
    if (sourceTrip && routeEditorState.draft.name === sourceTrip.name) {
      routeEditorState.draft.name = nextTripName();
      renderTripEditor();
    }
    showTripSaveDialog("new");
  } else {
    saveDraftAsNew();
  }
});

document.querySelector("#trip-editor").addEventListener("input", (event) => {
  if (event.target.matches("#trip-editor-name") && routeEditorState) {
    routeEditorState.draft.name = event.target.value;
  }
  const stopTime = event.target.closest("[data-stop-time]");
  if (stopTime && routeEditorState) {
    routeEditorState.draft.stops[Number(stopTime.dataset.stopTime)].time = stopTime.value;
  }
});

document.querySelector("#trip-editor").addEventListener("change", (event) => {
  const stopPlace = event.target.closest("[data-stop-place]");
  if (!stopPlace || !routeEditorState) return;
  const place = places.find((item) => item.id === stopPlace.value);
  if (!place) return;
  const index = Number(stopPlace.dataset.stopPlace);
  routeEditorState.draft.stops[index] = { ...place, time: routeEditorState.draft.stops[index].time };
});

document.querySelector("#trip-editor").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!routeEditorState) return;
  routeEditorState.draft.name = document.querySelector("#trip-editor-name").value.trim();
  if (!routeEditorState.draft.name) {
    document.querySelector("#trip-editor-name").focus();
    return;
  }
  if (routeEditorState.draft.stops.length === 0) {
    document.querySelector("#planner-status").textContent = "Ajoutez au moins une étape avant d’enregistrer le trajet.";
    return;
  }
  if (routeEditorState.mode === "edit") {
    saveDraftToSource();
  } else {
    showTripSaveDialog("new");
  }
});

placeNameInput.addEventListener("input", () => {
  selectedLocation = undefined;
  placeSearchRequestId += 1;
  clearTimeout(placeSearchTimeout);
  placeSearchController?.abort();
  const query = placeNameInput.value.trim();

  if (query.length < 2) {
    renderPlaceSuggestions([]);
    placeSearchStatus.textContent = "Saisissez au moins deux caractères pour rechercher un lieu.";
    return;
  }

  hidePlaceSuggestions();
  placeSearchStatus.textContent = "Recherche des lieux…";
  const requestId = placeSearchRequestId;
  placeSearchTimeout = setTimeout(() => {
    placeSearchController = new AbortController();
    searchPlaces(query, requestId, placeSearchController.signal).catch((error) => {
      if (requestId !== placeSearchRequestId || error.name === "AbortError") return;
      renderPlaceSuggestions([]);
      placeSearchStatus.textContent = `Impossible de rechercher les lieux : ${error.message}`;
    });
  }, 250);
});

placeNameInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" && !placeSuggestions.hidden) {
    event.preventDefault();
    placeSuggestions.querySelector(".place-suggestion")?.focus();
  } else if (event.key === "Escape") {
    hidePlaceSuggestions();
  }
});

placeSuggestions.addEventListener("keydown", (event) => {
  const options = [...placeSuggestions.querySelectorAll(".place-suggestion")];
  const index = options.indexOf(event.target.closest(".place-suggestion"));
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const direction = event.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (index + direction + options.length) % options.length;
    options[nextIndex]?.focus();
  } else if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    event.target.click();
  } else if (event.key === "Escape") {
    hidePlaceSuggestions();
    placeNameInput.focus();
  }
});

placeSuggestions.addEventListener("click", (event) => {
  const option = event.target.closest("[data-location-index]");
  if (!option) return;
  const location = suggestedLocations[Number(option.dataset.locationIndex)];
  if (!location) return;

  selectedLocation = location;
  placeNameInput.value = location.name;
  placeSearchStatus.textContent = `Lieu sélectionné : ${[location.name, locationDescription(location)].filter(Boolean).join(", ")}.`;
  hidePlaceSuggestions();
  placeNameInput.focus();
});

document.querySelector("#place-search").addEventListener("input", (event) => renderPlaces(event.target.value));
document.querySelector("#featured-place").addEventListener("change", (event) => {
  selectPlace(event.target.value);
  renderHomeWeather();
});

const addPlaceForm = document.querySelector("#add-place-form");
const addPlaceTrigger = document.querySelector("#show-add-place");
const addPlaceStatus = document.querySelector("#add-place-status");

addPlaceTrigger.addEventListener("click", () => {
  addPlaceForm.hidden = false;
  addPlaceTrigger.hidden = true;
  addPlaceTrigger.setAttribute("aria-expanded", "true");
  addPlaceStatus.textContent = "";
  placeNameInput.focus();
});

document.querySelector("#cancel-add-place").addEventListener("click", () => {
  addPlaceForm.reset();
  addPlaceForm.hidden = true;
  addPlaceTrigger.hidden = false;
  addPlaceTrigger.setAttribute("aria-expanded", "false");
  selectedLocation = undefined;
  renderPlaceSuggestions([]);
  document.querySelector("#erreurs").textContent = "";
  placeSearchStatus.textContent = "Saisissez au moins deux caractères pour rechercher un lieu.";
  addPlaceTrigger.focus();
});

addPlaceForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const errors = document.querySelector("#erreurs");
  errors.textContent = "";
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name")).trim();
  const time = String(form.get("time"));
  const messages = [];
  if (!name) messages.push("Saisissez le nom d’un lieu.");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) messages.push("Saisissez une heure valide au format 24 h (ex. 08:30).");
  if (messages.length) {
    errors.textContent = messages.join(" ");
    return;
  }
  if (!selectedLocation || name !== selectedLocation.name) {
    errors.textContent = "Choisissez un lieu dans les suggestions avant de l’ajouter.";
    placeNameInput.focus();
    return;
  }

  const { latitude, longitude } = selectedLocation;
  const id = `lieu-${Date.now()}`;
  places.push({ id, name, time, latitude, longitude, alertMinutes: 60, favorite: false });
  coordinatesByPlace.set(id, { latitude, longitude });
  savePlaces();
  renderPlaces(document.querySelector("#place-search").value);
  renderHomeWeather();
  renderRoutes();
  scheduleAlerts();
  refreshWeather();
  addPlaceForm.reset();
  selectedLocation = undefined;
  renderPlaceSuggestions([]);
  placeSearchStatus.textContent = "Saisissez au moins deux caractères pour rechercher un lieu.";
  addPlaceForm.hidden = true;
  addPlaceTrigger.hidden = false;
  addPlaceTrigger.setAttribute("aria-expanded", "false");
  errors.textContent = "";
  addPlaceStatus.textContent = `${name} a été ajouté à la liste.`;
  addPlaceTrigger.focus();
});

notificationSetting.checked = alertsEnabled;

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function updateNotificationStatus(message) {
  if (message) {
    notificationStatus.textContent = message;
  } else if (!alertsEnabled) {
    notificationStatus.textContent = "Choisissez un délai par lieu, puis activez les notifications.";
  } else if (!("Notification" in window)) {
    notificationStatus.textContent = "Les notifications du navigateur ne sont pas disponibles ici.";
  } else if (Notification.permission === "granted") {
    notificationStatus.textContent = "Rappels actifs tant que cette page reste ouverte.";
  } else if (Notification.permission === "denied") {
    notificationStatus.textContent = "Autorisation refusée. Modifiez ce réglage dans les paramètres du navigateur.";
  } else {
    notificationStatus.textContent = "Autorisez les notifications du navigateur en activant le rappel.";
  }
}

function schedulePlaceAlert(place) {
  const existingTimer = alertTimers.get(place.id);
  if (existingTimer) clearTimeout(existingTimer);
  alertTimers.delete(place.id);
  if (!alertsEnabled || place.alertMinutes === 0 || !("Notification" in window) || Notification.permission !== "granted") return;

  const now = new Date();
  const [hours, minutes] = place.time.split(":").map(Number);
  const arrival = new Date(now);
  arrival.setHours(hours, minutes, 0, 0);
  if (arrival <= now) arrival.setDate(arrival.getDate() + 1);

  let targetDate = dateKey(arrival);
  const sentKey = `${alertKey}-sent-${place.id}`;
  if (localStorage.getItem(sentKey) === targetDate) {
    arrival.setDate(arrival.getDate() + 1);
    targetDate = dateKey(arrival);
  }

  const notificationTime = arrival.getTime() - place.alertMinutes * 60 * 1000;
  const timer = setTimeout(() => {
    alertTimers.delete(place.id);
    const currentPlace = places.find((item) => item.id === place.id);
    if (!currentPlace || !alertsEnabled || currentPlace.alertMinutes === 0) return;
    if (arrival <= new Date()) {
      schedulePlaceAlert(currentPlace);
      return;
    }

    localStorage.setItem(sentKey, targetDate);
    try {
      new Notification(`Rappel météo · ${currentPlace.name}`, {
        body: `Vous passerez ici à ${currentPlace.time}.`,
        tag: `mameteo-${currentPlace.id}-${targetDate}`
      });
    } catch (error) {
      updateNotificationStatus(`Impossible d’afficher le rappel : ${error.message}`);
    }
    schedulePlaceAlert(currentPlace);
  }, Math.max(0, notificationTime - now.getTime()));
  alertTimers.set(place.id, timer);
}

function scheduleAlerts() {
  for (const timer of alertTimers.values()) clearTimeout(timer);
  alertTimers.clear();
  places.forEach(schedulePlaceAlert);
}

async function setAlerts(enabled) {
  if (!enabled) {
    alertsEnabled = false;
    localStorage.setItem(alertKey, "false");
    notificationSetting.checked = false;
    updateNotificationStatus();
    scheduleAlerts();
    return;
  }

  if (!("Notification" in window)) {
    alertsEnabled = false;
    localStorage.setItem(alertKey, "false");
    notificationSetting.checked = false;
    updateNotificationStatus("Les notifications du navigateur ne sont pas disponibles ici.");
    scheduleAlerts();
    return;
  }

  let permission = Notification.permission;
  if (permission === "default") {
    try {
      permission = await Notification.requestPermission();
    } catch (error) {
      alertsEnabled = false;
      localStorage.setItem(alertKey, "false");
      notificationSetting.checked = false;
      updateNotificationStatus(`Impossible de demander l’autorisation : ${error.message}`);
      scheduleAlerts();
      return;
    }
  }
  if (permission !== "granted") {
    alertsEnabled = false;
    localStorage.setItem(alertKey, "false");
    notificationSetting.checked = false;
    updateNotificationStatus(permission === "denied"
      ? "Autorisation refusée. Modifiez ce réglage dans les paramètres du navigateur."
      : "L’autorisation de notification n’a pas été accordée.");
    scheduleAlerts();
    return;
  }

  alertsEnabled = true;
  localStorage.setItem(alertKey, String(enabled));
  notificationSetting.checked = enabled;
  updateNotificationStatus();
  scheduleAlerts();
}

notificationSetting.addEventListener("change", () => { setAlerts(notificationSetting.checked); });

const todayLabel = new Intl.DateTimeFormat("fr-CH", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
document.querySelector("#today-label").textContent = `${todayLabel.toLocaleUpperCase("fr-CH")} · VOTRE MÉTÉO EN UN COUP D’ŒIL`;
renderPlaces();
renderHomeWeather();
renderRoutes();
updateNotificationStatus();
scheduleAlerts();
refreshWeather();
const weatherRefreshInterval = 30 * 60 * 1000;
setInterval(() => {
  if (!document.hidden) refreshWeather();
}, weatherRefreshInterval);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && (!weatherLastUpdated || Date.now() - weatherLastUpdated.getTime() >= weatherRefreshInterval)) {
    refreshWeather();
  }
});
window.addEventListener("hashchange", renderView);
renderView();
