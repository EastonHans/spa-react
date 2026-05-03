function SearchBar({ value, onChange }) {
  return (
    <label className="search-input">
      <span className="sr-only">Search projects</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search Projects"
        aria-label="Search projects"
      />
    </label>
  )
}

export default SearchBar
