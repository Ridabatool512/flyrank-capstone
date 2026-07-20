import { formatDate } from '../utils/formatDate';

function CurrentWeather({ weather, forecastDays, isDarkMode, now }) {
  const current = weather?.weather?.[0];
  const main = weather?.main;
  const wind = weather?.wind;
  const sys = weather?.sys;

  if (!weather) return null;

  const gradientClass = getGradientClass(current?.main || 'Clear');

  return (
    <section className={`current-weather ${gradientClass} ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="current-summary">
        <div>
          <p className="date-time">{formatDate(now / 1000, 'full')} • {formatDate(now / 1000, 'time')}</p>
          <h2>{weather.name}</h2>
          <p className="condition">{current?.description}</p>
        </div>
        <div className="temp-block">
          <img
            src={`https://openweathermap.org/img/wn/${current?.icon}@2x.png`}
            alt={current?.description}
          />
          <div>
            <p className="temperature">{Math.round(main.temp)}°C</p>
            <p className="feels">Feels like {Math.round(main.feels_like)}°C</p>
          </div>
        </div>
      </div>

      <div className="metrics-grid">
        <article className="metric-card">
          <h3>Humidity</h3>
          <p>{main.humidity}%</p>
        </article>
        <article className="metric-card">
          <h3>Wind</h3>
          <p>{Math.round(wind.speed)} m/s</p>
        </article>
        <article className="metric-card">
          <h3>Pressure</h3>
          <p>{main.pressure} hPa</p>
        </article>
        <article className="metric-card">
          <h3>Sunrise</h3>
          <p>{formatDate(sys.sunrise, 'time')}</p>
        </article>
        <article className="metric-card">
          <h3>Sunset</h3>
          <p>{formatDate(sys.sunset, 'time')}</p>
        </article>
      </div>

      <div className="forecast-row">
        {forecastDays.map((day) => (
          <div key={day.date} className="forecast-card">
            <p>{formatDate(day.dt, 'day')}</p>
            <img src={`https://openweathermap.org/img/wn/${day.icon}.png`} alt={day.description} />
            <p>{day.description}</p>
            <p>{Math.round(day.temp)}°C</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function getGradientClass(condition) {
  if (condition.toLowerCase().includes('rain')) {
    return 'rain';
  }

  if (condition.toLowerCase().includes('snow')) {
    return 'snow';
  }

  if (condition.toLowerCase().includes('cloud')) {
    return 'cloud';
  }

  return 'sun';
}

export default CurrentWeather;
