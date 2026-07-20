function WeatherCard({ title, value, icon }) {
  return (
    <article className="info-card">
      <div className="card-icon">{icon}</div>
      <div>
        <p className="card-label">{title}</p>
        <p className="card-value">{value}</p>
      </div>
    </article>
  );
}

export default WeatherCard;
