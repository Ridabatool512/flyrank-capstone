function Header({ isDarkMode, onToggleTheme }) {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Live Forecast</p>
        <h1>Weather Forecast</h1>
      </div>
      <button type="button" className="theme-toggle" onClick={onToggleTheme}>
        {isDarkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
    </header>
  );
}

export default Header;
