
const SuggestionsList = ({ suggestions, onSelect, activeIndex, query }) => {
  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  return (
    <ul className="suggestions-list" role="listbox">
      {suggestions.map((city, index) => {
        const matchedPart = city.slice(0, query.length);
        const remainingPart = city.slice(query.length);

        return (
          <li
            key={city}
            role="option"
            aria-selected={index === activeIndex}
            className={`suggestion-item ${index === activeIndex ? 'active' : ''}`}
            onMouseDown={(e) => {
              e.preventDefault();
              onSelect(city);
            }}
          >
            <span className="city-text">
              <strong className="matched-chars">{matchedPart}</strong>
              {remainingPart}
            </span>
            {index === activeIndex && <span className="key-badge">Tab ⇥</span>}
          </li>
        );
      })}
    </ul>
  );
};

export default SuggestionsList;
