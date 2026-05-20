import { FormEvent } from "react";
import { CitySuggestion } from "@/app/hooks/useWeather";
import { BiSolidHeart } from "react-icons/bi";

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  onSearch: (e: FormEvent<HTMLFormElement>) => void;
  isFavourite: boolean;
  onToggleFavourite: () => void;
  cityLoaded: boolean;
  suggestions: CitySuggestion[];
  showDropDown: boolean;
  onSelectSuggestion: (suggestion: CitySuggestion) => void;
  onLocate: () => void;
}

export default function Navbar({
  searchQuery,
  setSearchQuery,
  onSearch,
  isFavourite,
  onToggleFavourite,
  cityLoaded,
  suggestions,
  showDropDown,
  onSelectSuggestion,
  onLocate,
}: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span>☁️</span> WeatherApp
        </div>

        <div className="nav-actions">
          <div className="search-container">
            <form onSubmit={onSearch} className="search-form">
              <button
                type="button"
                className="locate-button"
                onClick={onLocate}
                title="Użyj mojej lokalizacji"
              >
                📍
              </button>
              <input
                type="text"
                placeholder="Wyszukaj miasto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-button">
                Szukaj
              </button>
            </form>
            {showDropDown && suggestions.length > 0 && (
              <ul className="suggestions-dropdown">
                {suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    onClick={() => onSelectSuggestion(suggestion)}
                    className="suggestion-item"
                  >
                    {suggestion.name}, {suggestion.country}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            suppressHydrationWarning
            onClick={onToggleFavourite}
            disabled={!cityLoaded}
            className={`star-btn ${!cityLoaded ? "star-disabled" : ""}`}
            title="Dodaj do ulubionych"
          >
            {isFavourite ? "⭐" : "☆"}
          </button>
        </div>
      </div>
    </nav>
  );
}
