"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useWeather } from "@/app/hooks/useWeather";
import { useSettings } from "@/app/hooks/useSettings";

export default function SettingsPage() {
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

  const { settings, updateSetting } = useSettings();

  return (
    <>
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

        <div className="main-content">
          <div className="settings-container">
            <h1 className="settings-main-title">⚙️ Ustawienia aplikacji</h1>

            <div className="settings-form">
              <div className="settings-section">
                <h2 className="settings-section-title">
                  Konfiguracja jednostek
                </h2>

                <div className="settings-group">
                  <label className="settings-label">
                    Jednostka temperatury
                  </label>
                  <div className="settings-options">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="unit"
                        checked={settings.unit === "celsius"}
                        onChange={() => updateSetting("unit", "celsius")}
                      />
                      <span>Celsjusz (°C)</span>
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="unit"
                        checked={settings.unit === "fahrenheit"}
                        onChange={() => updateSetting("unit", "fahrenheit")}
                      />
                      <span>Fahrenheit (°F)</span>
                    </label>
                  </div>
                </div>

                <div className="settings-group">
                  <label className="settings-label">Prędkość wiatru</label>
                  <div className="settings-options">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="wind"
                        checked={settings.windSpeed === "kmh"}
                        onChange={() => updateSetting("windSpeed", "kmh")}
                      />
                      <span>Kilometry na godzinę (km/h)</span>
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="wind"
                        checked={settings.windSpeed === "mph"}
                        onChange={() => updateSetting("windSpeed", "mph")}
                      />
                      <span>Mile na godzinę (mph)</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <h2 className="settings-section-title">
                  Wygląd i powiadomienia
                </h2>

                <div className="settings-group">
                  <label className="settings-label">Motyw wizualny</label>
                  <select
                    value={settings.theme}
                    onChange={(e) => {
                      const newTheme = e.target.value as "light" | "dark";
                      updateSetting("theme", newTheme);
                      window.dispatchEvent(
                        new CustomEvent("themeChanged", { detail: newTheme }),
                      );
                    }}
                    className="settings-select"
                  >
                    <option value="light">Jasny (Biało-Zielony)</option>
                    <option value="dark">Ciemny (Emerald Night)</option>
                  </select>
                </div>

                <div className="settings-group">
                  <label className="settings-label" htmlFor="default-city">
                    Domyślne miasto przy starcie
                  </label>
                  <input
                    id="default-city"
                    type="text"
                    value={settings.defaultCity}
                    onChange={(e) =>
                      updateSetting("defaultCity", e.target.value)
                    }
                    className="settings-input-text"
                  />
                </div>

                <div className="settings-group toggle-group">
                  <label className="settings-label" htmlFor="notifications">
                    Powiadomienia o alertach pogodowych
                  </label>
                  <input
                    id="notifications"
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e) =>
                      updateSetting("notifications", e.target.checked)
                    }
                    className="settings-checkbox"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
