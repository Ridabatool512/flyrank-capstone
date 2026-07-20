import WeatherCard from './WeatherCard';

function Forecast({ forecastItems }) {
  return (
    <section className="forecast-section">
      <div className="section-heading">
        <h3>5-Day Forecast</h3>
        <p>Daily outlook at a glance</p>
      </div>
      <div className="forecast-list">
        {forecastItems.map((item) => (
          <WeatherCard
            key={item.date}
            title={item.date}
            value={`${Math.round(item.temp)}°C • ${item.description}`}
            icon={<span>{item.icon}</span>}
          />
        ))}
      </div>
    </section>
  );
}

export default Forecast;
