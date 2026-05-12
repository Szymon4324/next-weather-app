import { FormEvent } from "react";

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  onSearch: (e: FormEvent<HTMLFormElement>) => void;
  isFavourite: boolean;
  onToggleFavourite: () => void;
  cityLoaded: boolean;
}

export default function Navbar({
  searchQuery,
  setSearchQuery,
  onSearch,
  isFavourite,
  onToggleFavourite,
  cityLoaded,
}: NavbarProps) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span>☁️</span> WeatherApp
        </div>

        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <form onSubmit={onSearch} className="search-form">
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
