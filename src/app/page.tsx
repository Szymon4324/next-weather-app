"use client";

import Navbar from "@/components/Navbar";
import CurrentWeather from "@/components/CurrentWeather";
import WeeklyForecast from "@/components/WeeklyForecast";
import FavouriteCities from "@/components/FavouritesCities";
import Sidebar from "@/components/Sidebar";
import {
  useWeather,
  getDailyForecast,
  ForecastItem,
} from "@/app/hooks/useWeather";
import { useSettings } from "@/app/hooks/useSettings";
import { useEffect } from "react";
import "./globals.css";
import WeatherChart from "@/components/WeatherChart";

export default function Home() {
  const {
    searchQuery,
    setSearchQuery,
    weatherData,
    loading,
    error,
    favourites,
    suggestions,
    dropdown,
    currentCityName,
    isFavourite,
    handleSearch,
    handleSuggestion,
    handleSelectFavourite,
    handleLocate,
    toggleFavourite,
  } = useWeather();

  const { settings } = useSettings();

  useEffect(() => {
    if (settings?.defaultCity && !weatherData && !loading && !error) {
      handleSelectFavourite(settings.defaultCity);
    }
  }, [settings, weatherData, loading, error, handleSelectFavourite]);

  let weatherContent = null;

  if (loading) {
    weatherContent = (
      <p
        style={{
          textAlign: "center",
          marginTop: "2rem",
          color: "#16a34a",
          fontWeight: 700,
        }}
      >
        Ładowanie danych...
      </p>
    );
  } else if (error) {
    weatherContent = (
      <p
        style={{
          textAlign: "center",
          color: "#ef4444",
          marginTop: "2rem",
          fontWeight: 700,
        }}
      >
        Błąd: {error}
      </p>
    );
  } else if (!weatherData) {
    weatherContent = (
      <p
        style={{
          textAlign: "center",
          marginTop: "2rem",
          color: "var(--text-muted)",
          fontWeight: 700,
        }}
      >
        Wyszukaj miasto, aby zobaczyć pogodę.
      </p>
    );
  } else {
    weatherContent = (
      <>
        <CurrentWeather data={weatherData.current} />
        <WeeklyForecast data={getDailyForecast(weatherData.forecast.list)} />
      </>
    );
  }

  const favouriteContent = (
    <FavouriteCities cities={favourites} onSelectCity={handleSelectFavourite} />
  );

  let chartData: { label: string; temp: number; pop: number; aqi: number }[] =
    [];

  if (weatherData && weatherData.forecast) {
    chartData = weatherData.forecast.list
      .slice(0, 8)
      .map((item: ForecastItem) => {
        let rawTemp = Math.round(item.main.temp_max);

        if (settings.unit === "fahrenheit") {
          rawTemp = Math.round((rawTemp * 9) / 5 + 32);
        }

        return {
          label: new Date(item.dt * 1000).toLocaleTimeString("pl-PL", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          temp: rawTemp,
          pop: Math.round(item.pop * 100),
          aqi: item.aqi ?? 2,
        };
      });
  }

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
        <div className="main-content">{weatherContent}</div>
        <div className="FavouriteCities-List">{favouriteContent}</div>

        {chartData.length > 0 && (
          <div className="chart-section">
            <h3 className="chart-title">
              Prognoza na najbliższe 24h (
              {settings.unit === "celsius" ? "°C" : "°F"})
            </h3>
            <WeatherChart data={chartData} color="#16a34a" />
          </div>
        )}
      </main>
    </>
  );
}
