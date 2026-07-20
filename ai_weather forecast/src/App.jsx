import { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import Header from './components/Header';
import Loader from './components/Loader';
import SearchBar from './components/SearchBar';
import { getWeatherData } from './services/weatherApi';
import { buildDailyForecast } from './utils/formatDate';

function App() {
  const [city, setCity] = useState(() => {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem('weather-last-city') || '';
  });
  const [weather, setWeather] = useState(null);
  const [forecastItems, setForecastItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentTime, setCurrentTime] = useState(() => Date.now());
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('weather-theme') === 'dark';
  });

  const applyWeatherData = useCallback((data, value) => {
    setWeather(data.weather);
    setForecastItems(buildDailyForecast(data.forecast.list));
    setCity(value);
    localStorage.setItem('weather-last-city', value);
  }, []);

  const loadWeather = useCallback(async (value) => {
    setLoading(true);
    setError('');

    try {
      const data = await getWeatherData({ city: value });
      applyWeatherData(data, value);
    } catch (err) {
      setError(err.message || 'Unable to load weather.');
    } finally {
      setLoading(false);
    }
  }, [applyWeatherData]);

  useEffect(() => {
    const savedCity = localStorage.getItem('weather-last-city');
    if (!savedCity) return undefined;

    const timer = window.setTimeout(() => {
      void loadWeather(savedCity);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadWeather]);

  useEffect(() => {
    document.body.dataset.theme = isDarkMode ? 'dark' : 'light';
    localStorage.setItem('weather-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!city.trim()) return;
    await loadWeather(city.trim());
  };

  const handleUseLocation = async () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      return;
    }

    setLoading(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await getWeatherData({ lat: latitude, lon: longitude });
          applyWeatherData(data, 'Your Location');
        } catch (err) {
          setError(err.message || 'Unable to fetch location weather.');
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError('Location permission was denied.');
        setLoading(false);
      },
    );
  };

  const currentDate = useMemo(() => new Date(currentTime).toLocaleString(), [currentTime]);

  return (
    <div className="app-shell">
      <Header isDarkMode={isDarkMode} onToggleTheme={() => setIsDarkMode((value) => !value)} />

      <SearchBar
        city={city}
        onCityChange={setCity}
        onSubmit={handleSubmit}
        onUseLocation={handleUseLocation}
        loading={loading}
      />

      {error && <p className="status error">{error}</p>}

      {loading ? (
        <Loader />
      ) : weather ? (
        <>
          <p className="status">Last updated: {currentDate}</p>
          <CurrentWeather weather={weather} forecastDays={forecastItems} isDarkMode={isDarkMode} now={currentTime} />
          <Forecast forecastItems={forecastItems} />
        </>
      ) : (
        <p className="status">Search for a city to see the forecast.</p>
      )}
    </div>
  );
}

export default App;
