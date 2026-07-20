const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

function buildUrl(endpoint, params = {}) {
  const searchParams = new URLSearchParams({
    appid: apiKey,
    units: 'metric',
    ...params,
  });

  return `${BASE_URL}${endpoint}?${searchParams.toString()}`;
}

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.message || 'Unable to fetch weather data.';
    throw new Error(message);
  }

  return response.json();
}

export async function getWeatherData({ city, lat, lon }) {
  if (!apiKey) {
    throw new Error('Add VITE_OPENWEATHER_API_KEY to your .env file to use the app.');
  }

  const weatherUrl = lat != null && lon != null
    ? buildUrl('/weather', { lat, lon })
    : buildUrl('/weather', { q: city });

  const forecastUrl = lat != null && lon != null
    ? buildUrl('/forecast', { lat, lon })
    : buildUrl('/forecast', { q: city });

  const [weather, forecast] = await Promise.all([
    fetchJson(weatherUrl),
    fetchJson(forecastUrl),
  ]);

  return { weather, forecast };
}
