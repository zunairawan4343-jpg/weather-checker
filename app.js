document.addEventListener("DOMContentLoaded", () => {
  const locationElem = document.querySelector(".weather-location");
  const tempElem = document.querySelector(".weather-temp");
  const descElem = document.querySelector(".weather-desc");
  const iconElem = document.querySelector(".weather-icon");
  const windElem = document.querySelector(".weather-wind");
  const searchBtn = document.querySelector("button");
  const searchInput = document.querySelector("input");

  async function getCoordinates(city) {
    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
      const data = await res.json();
      return data.results ? data.results[0] : null;
    } catch (err) {
      console.error(err);
      return null;
    }
  }

  async function fetchWeather(city) {
    const coords = await getCoordinates(city);
    if (!coords) {
      alert("Location not found!");
      return;
    }

    const { latitude, longitude, name } = coords;

    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`);
    const data = await res.json();

    const temp = data.current_weather.temperature;
    const wind = data.current_weather.windspeed;
    const weatherCode = data.current_weather.weathercode;

    const iconMap = {
      0: ['☀️', 'Clear'],
      1: ['🌤️', 'Mostly Clear'],
      2: ['⛅', 'Partly Cloudy'],
      3: ['☁️', 'Cloudy'],
      61: ['🌧️', 'Rain'],
      95: ['⛈️', 'Thunderstorm'],
    };
    const [icon, desc] = iconMap[weatherCode] || ['?', 'Unknown'];

    if (locationElem) locationElem.textContent = name;
    if (tempElem) tempElem.textContent = `${temp}°C`;
    if (descElem) descElem.textContent = desc;
    if (iconElem) iconElem.textContent = icon;
    if (windElem) windElem.textContent = `${wind} km/h`;
  }

  if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
      const city = searchInput.value.trim();
      if (city) fetchWeather(city);
    });
  }
});
