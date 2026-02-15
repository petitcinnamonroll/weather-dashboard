// Weather code to cute cartoon emoji mapping
const weatherEmojis = {
  0: '☀️',    // Clear sky
  1: '🌤️',   // Mainly clear
  2: '⛅',    // Partly cloudy
  3: '☁️',    // Overcast
  45: '🌫️',  // Fog
  48: '🌫️',  // Rime fog
  51: '🌦️',  // Light drizzle
  53: '🌦️',  // Moderate drizzle
  55: '🌧️',  // Dense drizzle
  56: '🌧️',  // Freezing drizzle light
  57: '🌧️',  // Freezing drizzle dense
  61: '🌧️',  // Slight rain
  63: '🌧️',  // Moderate rain
  65: '🌧️',  // Heavy rain
  66: '🌧️',  // Freezing rain light
  67: '🌧️',  // Freezing rain heavy
  71: '🌨️',  // Slight snow
  73: '🌨️',  // Moderate snow
  75: '❄️',   // Heavy snow
  77: '❄️',   // Snow grains
  80: '🌦️',  // Rain showers slight
  81: '🌧️',  // Rain showers moderate
  82: '⛈️',   // Rain showers violent
  85: '🌨️',  // Snow showers slight
  86: '🌨️',  // Snow showers heavy
  95: '⛈️',   // Thunderstorm
  96: '⛈️',   // Thunderstorm with hail
  99: '⛈️',   // Thunderstorm with heavy hail
};

// Night variants for clear/partly cloudy
const weatherEmojisNight = {
  0: '🌙',
  1: '🌙',
};

const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Dense drizzle',
  56: 'Freezing drizzle',
  57: 'Freezing drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Heavy freezing rain',
  71: 'Light snow',
  73: 'Snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Light showers',
  81: 'Showers',
  82: 'Heavy showers',
  85: 'Light snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Severe thunderstorm',
};

const weatherDescriptionsNight = {
  0: 'Clear night',
  1: 'Clear night',
};

const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Map weather codes to background types
function getWeatherBgType(code) {
  if ([0, 1].includes(code)) return 'sunny';
  if ([2, 3].includes(code)) return 'cloudy';
  if ([45, 48].includes(code)) return 'foggy';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'rainy';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snowy';
  if ([95, 96, 99].includes(code)) return 'thunder';
  return 'cloudy';
}

// Current background state
let currentBgKey = null; // e.g. "sunny-day" or "rainy-night"
let currentWeatherCode = null;
let currentIsDay = true;

function updateAnimatedBackground() {
  const bg = document.getElementById('weather-bg');

  if (cities.length !== 1 || currentWeatherCode === null) {
    // Remove animated background, restore theme
    bg.innerHTML = '';
    bg.classList.add('hidden');
    document.body.className = currentTheme === 'light' ? 'light' : '';
    currentBgKey = null;
    return;
  }

  const bgType = getWeatherBgType(currentWeatherCode);
  const timeOfDay = currentIsDay ? 'day' : 'night';
  const bgKey = `${bgType}-${timeOfDay}`;

  if (bgKey === currentBgKey) return;
  currentBgKey = bgKey;

  // Reset body classes for animated bg
  document.body.className = `single-city bg-${bgKey}`;
  bg.classList.remove('hidden');
  bg.innerHTML = '';

  switch (bgType) {
    case 'sunny':
      if (currentIsDay) {
        bg.innerHTML = '<div class="sun-orb"></div><div class="sun-ray"></div>';
      } else {
        // Night: moon + stars
        let stars = '';
        for (let i = 0; i < 30; i++) {
          const top = Math.random() * 60;
          const left = Math.random() * 100;
          const dur = 2 + Math.random() * 4;
          const delay = Math.random() * 3;
          const size = 1 + Math.random() * 2;
          stars += `<div class="star" style="top:${top}%;left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;"></div>`;
        }
        bg.innerHTML = '<div class="moon-orb"></div>' + stars;
      }
      break;

    case 'cloudy':
      bg.innerHTML = '<div class="cloud cloud-1"></div><div class="cloud cloud-2"></div><div class="cloud cloud-3"></div>';
      break;

    case 'rainy': {
      let drops = '';
      for (let i = 0; i < 60; i++) {
        const left = Math.random() * 100;
        const dur = 0.6 + Math.random() * 0.6;
        const delay = Math.random() * 2;
        const height = 15 + Math.random() * 25;
        drops += `<div class="raindrop" style="left:${left}%;height:${height}px;animation-duration:${dur}s;animation-delay:${delay}s;"></div>`;
      }
      bg.innerHTML = '<div class="cloud cloud-1"></div><div class="cloud cloud-2"></div>' + drops;
      break;
    }

    case 'snowy': {
      let flakes = '';
      for (let i = 0; i < 40; i++) {
        const left = Math.random() * 100;
        const dur = 4 + Math.random() * 6;
        const delay = Math.random() * 5;
        const size = 3 + Math.random() * 5;
        flakes += `<div class="snowflake" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;"></div>`;
      }
      bg.innerHTML = flakes;
      break;
    }

    case 'thunder': {
      let drops = '';
      for (let i = 0; i < 50; i++) {
        const left = Math.random() * 100;
        const dur = 0.5 + Math.random() * 0.5;
        const delay = Math.random() * 2;
        const height = 15 + Math.random() * 25;
        drops += `<div class="raindrop" style="left:${left}%;height:${height}px;animation-duration:${dur}s;animation-delay:${delay}s;"></div>`;
      }
      bg.innerHTML = '<div class="lightning-flash"></div><div class="lightning-flash"></div>' + drops;
      break;
    }

    case 'foggy':
      bg.innerHTML = '<div class="fog-layer"></div><div class="fog-layer"></div><div class="fog-layer"></div>';
      break;
  }
}

// ===== Theme Toggle =====
let currentTheme = localStorage.getItem('weatherTheme') || 'dark';
const themeToggle = document.getElementById('theme-toggle');

function applyTheme() {
  // Only apply theme classes when not in single-city animated mode
  if (cities.length !== 1 || currentWeatherCode === null) {
    document.body.className = currentTheme === 'light' ? 'light' : '';
  }
  themeToggle.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('weatherTheme', currentTheme);
}

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme();
});

// State
let cities = JSON.parse(localStorage.getItem('weatherCities') || '[]');

// DOM
const cityGrid = document.getElementById('city-grid');
const addBtn = document.getElementById('add-city-btn');
const modal = document.getElementById('search-modal');
const modalClose = document.getElementById('modal-close');
const cityInput = document.getElementById('city-input');
const searchResults = document.getElementById('search-results');

// Event listeners
addBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

let searchTimeout = null;
cityInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  const query = cityInput.value.trim();
  if (query.length < 2) {
    searchResults.innerHTML = '';
    return;
  }
  searchTimeout = setTimeout(() => searchCities(query), 300);
});

// Search cities using Open-Meteo geocoding
async function searchCities(query) {
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`
    );
    const data = await res.json();

    searchResults.innerHTML = '';

    if (!data.results || data.results.length === 0) {
      searchResults.innerHTML = '<li style="color:var(--text-dim);cursor:default;">No cities found</li>';
      return;
    }

    data.results.forEach((city) => {
      const li = document.createElement('li');
      li.innerHTML = `${city.name} <span class="result-country">${city.admin1 ? city.admin1 + ', ' : ''}${city.country || ''}</span>`;
      li.addEventListener('click', () => addCity(city));
      searchResults.appendChild(li);
    });
  } catch {
    searchResults.innerHTML = '<li style="color:#ef4444;cursor:default;">Search failed. Try again.</li>';
  }
}

// Add a city
function addCity(city) {
  const exists = cities.find(
    (c) => c.latitude === city.latitude && c.longitude === city.longitude
  );
  if (exists) {
    closeModal();
    return;
  }

  const cityData = {
    name: city.name,
    country: city.country || '',
    admin1: city.admin1 || '',
    latitude: city.latitude,
    longitude: city.longitude,
  };

  cities.push(cityData);
  saveCities();
  closeModal();

  // If we now have more than one city, clear the animated bg
  if (cities.length > 1) {
    currentWeatherCode = null;
    currentBgKey = null;
    updateAnimatedBackground();
  }

  renderCard(cityData);
  fetchWeather(cityData);
}

// Remove a city
function removeCity(latitude, longitude) {
  cities = cities.filter(
    (c) => !(c.latitude === latitude && c.longitude === longitude)
  );
  saveCities();
  currentWeatherCode = null;
  currentBgKey = null;
  updateAnimatedBackground();
  renderAllCards();
}

// Save to localStorage
function saveCities() {
  localStorage.setItem('weatherCities', JSON.stringify(cities));
}

// Determine if it's daytime at the city based on sunrise/sunset
function isDaytime(currentTimeStr, sunriseStr, sunsetStr) {
  // All strings are ISO timestamps in the city's local timezone from Open-Meteo
  const now = new Date(currentTimeStr).getTime();
  const sunrise = new Date(sunriseStr).getTime();
  const sunset = new Date(sunsetStr).getTime();
  return now >= sunrise && now <= sunset;
}

// Fetch weather for a city
async function fetchWeather(city) {
  const cardEl = document.querySelector(
    `.weather-card[data-lat="${city.latitude}"][data-lon="${city.longitude}"]`
  );
  if (!cardEl) return;

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto&forecast_days=6`
    );
    const data = await res.json();

    const current = data.current;
    const daily = data.daily;

    // Determine day/night for this city
    const isDay = isDaytime(current.time, daily.sunrise[0], daily.sunset[0]);

    // Update animated background if single city
    if (cities.length === 1) {
      currentWeatherCode = current.weather_code;
      currentIsDay = isDay;
      updateAnimatedBackground();
    }

    // Pick emoji and description based on day/night
    const emoji = (!isDay && weatherEmojisNight[current.weather_code])
      ? weatherEmojisNight[current.weather_code]
      : weatherEmojis[current.weather_code] || '🌡️';

    const desc = (!isDay && weatherDescriptionsNight[current.weather_code])
      ? weatherDescriptionsNight[current.weather_code]
      : weatherDescriptions[current.weather_code] || 'Unknown';

    // Build forecast (skip today, take next 5 days)
    let forecastHTML = '';
    for (let i = 1; i <= 5; i++) {
      const date = new Date(daily.time[i] + 'T00:00:00');
      forecastHTML += `
        <div class="forecast-day">
          <span class="forecast-day-name">${dayNames[date.getDay()]}</span>
          <span class="forecast-icon">${weatherEmojis[daily.weather_code[i]] || '🌡️'}</span>
          <div class="forecast-temps">
            <div class="forecast-high">${Math.round(daily.temperature_2m_max[i])}°</div>
            <div class="forecast-low">${Math.round(daily.temperature_2m_min[i])}°</div>
          </div>
        </div>
      `;
    }

    cardEl.innerHTML = `
      <div class="card-header">
        <div>
          <div class="card-city-name">${city.name}</div>
          <div class="card-country">${city.admin1 ? city.admin1 + ', ' : ''}${city.country}</div>
        </div>
        <button class="remove-btn" title="Remove city">&times;</button>
      </div>
      <div class="current-weather">
        <div class="weather-graphic">${emoji}</div>
        <div class="current-details">
          <div class="current-temp">${Math.round(current.temperature_2m)}°F</div>
          <div class="current-desc">${desc}</div>
        </div>
      </div>
      <div class="weather-stats">
        <div class="stat">
          <span class="stat-icon">💨</span>
          <span class="stat-value">${Math.round(current.wind_speed_10m)} mph</span>
        </div>
        <div class="stat">
          <span class="stat-icon">💧</span>
          <span class="stat-value">${current.relative_humidity_2m}%</span>
        </div>
        <div class="stat">
          <span class="stat-icon">🔺</span>
          <span class="stat-value">${Math.round(daily.temperature_2m_max[0])}°</span>
        </div>
        <div class="stat">
          <span class="stat-icon">🔻</span>
          <span class="stat-value">${Math.round(daily.temperature_2m_min[0])}°</span>
        </div>
      </div>
      <div class="forecast-title">5-Day Forecast</div>
      <div class="forecast-row">${forecastHTML}</div>
    `;

    // Attach remove handler
    cardEl.querySelector('.remove-btn').addEventListener('click', () => {
      removeCity(city.latitude, city.longitude);
    });
  } catch {
    cardEl.innerHTML = `
      <div class="card-header">
        <div>
          <div class="card-city-name">${city.name}</div>
          <div class="card-country">${city.admin1 ? city.admin1 + ', ' : ''}${city.country}</div>
        </div>
        <button class="remove-btn" title="Remove city">&times;</button>
      </div>
      <p style="color:#ef4444;text-align:center;padding:2rem 0;">Failed to load weather data</p>
    `;
    cardEl.querySelector('.remove-btn').addEventListener('click', () => {
      removeCity(city.latitude, city.longitude);
    });
  }
}

// Render a single card (loading state)
function renderCard(city) {
  const card = document.createElement('div');
  card.className = 'weather-card';
  card.dataset.lat = city.latitude;
  card.dataset.lon = city.longitude;
  card.innerHTML = `
    <div class="card-header">
      <div>
        <div class="card-city-name">${city.name}</div>
        <div class="card-country">${city.admin1 ? city.admin1 + ', ' : ''}${city.country}</div>
      </div>
    </div>
    <div class="card-loading"><div class="spinner"></div></div>
  `;
  cityGrid.appendChild(card);
  updateEmptyState();
}

// Render all cards
function renderAllCards() {
  cityGrid.innerHTML = '';
  if (cities.length === 0) {
    updateEmptyState();
    return;
  }
  cities.forEach((city) => {
    renderCard(city);
    fetchWeather(city);
  });
}

// Empty state
function updateEmptyState() {
  const existing = cityGrid.querySelector('.empty-state');
  if (cities.length === 0 && !existing) {
    cityGrid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🌤️</div>
        <p>Click the <strong>+</strong> button to add your first city</p>
      </div>
    `;
  } else if (cities.length > 0 && existing) {
    existing.remove();
  }
}

// Modal
function openModal() {
  modal.classList.remove('hidden');
  cityInput.value = '';
  searchResults.innerHTML = '';
  setTimeout(() => cityInput.focus(), 100);
}

function closeModal() {
  modal.classList.add('hidden');
}

// Keyboard shortcut
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Init
applyTheme();
renderAllCards();
