"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useWeather } from "@/app/hooks/useWeather";

export default function PowietrzePage() {
  const {
    searchQuery,
    setSearchQuery,
    currentCityName,
    isFavourite,
    suggestions,
    dropdown,
    handleSearch,
    handleSuggestion,
    handleLocate,
    toggleFavourite,
  } = useWeather();

  return (
    <div className="weather-app">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
        isFavourite={isFavourite}
        onToggleFavourite={toggleFavourite}
        cityLoaded={!!currentCityName}
        suggestions={suggestions}
        showDropDown={dropdown}
        onSelectSuggestion={handleSuggestion}
        onLocate={handleLocate}
      />
      <main className="main">
        <Sidebar />
        <div className="main-content" style={{ padding: "2rem" }}>
          <h1>Jakość powietrza</h1>
          <p>
            Tutaj znajdą się szczegółowe informacje dotyczące jakości powietrza.
          </p>
        </div>
      </main>
    </div>
  );
}
