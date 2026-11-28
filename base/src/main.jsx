
import { useState } from 'react';
import cities from './cities.json';
import SuggestionsList from './SuggestionsList';

const Input = ({ handleChange, hint }) => {
  const [value, setValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Case-sensitive filtering based on exact prefix match
  const updateSuggestions = (inputValue) => {
    if (!inputValue) {
      setSuggestions([]);
      setActiveIndex(-1);
      return;
    }

    const filtered = cities.filter((city) => city.startsWith(inputValue));
    setSuggestions(filtered);
    setActiveIndex(filtered.length > 0 ? 0 : -1);
  };

  const onInputChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    updateSuggestions(newValue);
    if (handleChange) {
      handleChange(e);
    }
  };

  const handleSelectCity = (city) => {
    setValue(city);
    setSuggestions([]);
    setActiveIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if ((e.key === 'Tab' || e.key === 'Enter' || e.key === 'ArrowRight') && activeIndex >= 0) {
      const selected = suggestions[activeIndex];
      if (selected && value !== selected) {
        e.preventDefault();
        handleSelectCity(selected);
      }
    } else if (e.key === 'Escape') {
      setSuggestions([]);
      setActiveIndex(-1);
    }
  };

  const handleClear = () => {
    setValue('');
    setSuggestions([]);
    setActiveIndex(-1);
  };

  const isExactMatch = value.length > 0 && cities.includes(value);
  const hasPartialMatch = value.length > 0 && suggestions.length > 0;
  const isInvalid = value.length > 0 && !isExactMatch && !hasPartialMatch;

  const currentMask =
    value && suggestions.length > 0
      ? suggestions[activeIndex >= 0 ? activeIndex : 0]
      : hint || '';

  let statusClass = '';
  if (isExactMatch) {
    statusClass = 'status-valid';
  } else if (isInvalid) {
    statusClass = 'status-invalid';
  }

  return (
    <div className="input-container">
      <div className={`input ${statusClass}`}>
        <label htmlFor="input" aria-hidden="true">
          {currentMask}
        </label>
        <input
          type="text"
          id="input"
          value={value}
          onChange={onInputChange}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck="false"
        />
        {value && (
          <button
            type="button"
            className="clear-btn"
            onClick={handleClear}
            title="Clear input"
            aria-label="Clear input">✕</button>
        )}
      </div>

      {/* Status feedback message */}
      {isExactMatch && (
        <div className="status-message valid">
          ✓ <strong>{value}</strong> selected successfully!
        </div>
      )}
      {isInvalid && (
        <div className="status-message invalid">
          ✕ No matching city found (Note: search is case-sensitive)
        </div>
      )}
      {hasPartialMatch && !isExactMatch && (
        <div className="status-message info">
          {suggestions.length} {suggestions.length === 1 ? 'city' : 'cities'} found — press{' '}
          <kbd>Tab</kbd> or <kbd>Enter</kbd> to autocomplete
        </div>
      )}

      <SuggestionsList
        suggestions={suggestions}
        onSelect={handleSelectCity}
        activeIndex={activeIndex}
        query={value}
      />
    </div>
  );
};

export default Input;
