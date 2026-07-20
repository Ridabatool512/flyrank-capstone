function Loader() {
  return (
    <div className="loader" aria-live="polite">
      <div className="loader-spinner" />
      <p>Loading weather data…</p>
    </div>
  );
}

export default Loader;
