function SearchBar({ city, onCityChange, onSubmit, onUseLocation, loading }) {
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="city-search">
        Search city
      </label>
      <input
        id="city-search"
        type="text"
        value={city}
        onChange={(event) => onCityChange(event.target.value)}
        placeholder="Search for a city"
        autoComplete="off"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Searching…' : 'Search'}
      </button>
      <button type="button" className="secondary" onClick={onUseLocation}>
        Use My Location
      </button>
    </form>
  );
}

export default SearchBar;
