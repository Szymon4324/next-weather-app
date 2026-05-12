import React from "react";

interface FavouriteCitiesProps {
  cities: string[];
  onSelectCity: (city: string) => void;
}

export default function FavouriteCities({ cities, onSelectCity }: FavouriteCitiesProps) {
  let content = null;

  if (cities.length === 0) {
    content = (
      <p className="favourite-empty">
        Brak ulubionych miast. Znajdź miasto i kliknij gwiazdkę.
      </p>
    );
  } else {
    const listItems = cities.map((city) => (
      <li
        key={city}
        className="favourite-item"
        onClick={() => onSelectCity(city)}
      >
        <span className="favourite-city-name">{city}</span>
        <span className="favourite-arrow">➡️</span>
      </li>
    ));

    content = <ul className="favourite-list">{listItems}</ul>;
  }

  // --- CZYSTY RETURN ---
  return (
    <div className="favourite-section">
      <h2 className="favourite-title">⭐ Ulubione</h2>
      {content}
    </div>
  );
}