"use client";

import { useState, FormEvent, useEffect, useCallback, useRef } from "react";
import Navbar from "@/components/Navbar";
import CurrentWeather from "@/components/CurrentWeather";
import WeeklyForecast from "@/components/WeeklyForecast";
import FavouriteCities from "@/components/FavouritesCities";
import "./globals.css";

export interface WeatherInfo {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

export interface ForecastItem {
  dt: number;
  dt_txt: string;
  main: {
    temp_max: number;
    temp_min: number;
  };
  weather: {
    icon: string;
  }[];
}

export interface WeatherApiResponse {
  current: WeatherInfo;
  forecast: {
    list: ForecastItem[];
  };
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherApiResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [favourites, setFavourites] = useState<string[]>([]);


  const lastFetchedCity = useRef("");

  useEffect(() => {
    const storedFavs = localStorage.getItem("weatherFavs");
    if (storedFavs) {
      try {
        const parsedFavs = JSON.parse(storedFavs);
        setTimeout(() => {
          setFavourites(parsedFavs);
        }, 0);
      } catch {
        console.error("Błąd odczytu ulubionych miast z localStorage");
      }
    }
  }, []);

  const fetchWeather = useCallback(async (city: string) => {
    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    if (trimmedCity.toLowerCase() === lastFetchedCity.current.toLowerCase())
      return;

    setLoading(true);
    setError("");
    setWeatherData(null);

    try {
      const res = await fetch(`/api/weather?city=${trimmedCity}`);
      const data = await res.json();

      if (!res.ok) {
        lastFetchedCity.current = ""; 
        throw new Error(data.error || "Nie udało się pobrać danych");
      }

      lastFetchedCity.current = trimmedCity; 
      setWeatherData(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Wystąpił nieznany błąd");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length < 3) return;

    const timer = setTimeout(() => {
      fetchWeather(searchQuery);
    }, 800);

    return () => clearTimeout(timer);
  }, [searchQuery, fetchWeather]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchWeather(searchQuery); 
  };

  const handleSelectFavourite = (city: string) => {
    setSearchQuery(city);
    fetchWeather(city); 
  };

  const currentCityName = weatherData?.current.name || null;
  const isFavourite = currentCityName
    ? favourites.includes(currentCityName)
    : false;

  const toggleFavourite = () => {
    if (!currentCityName) return;

    let updatedFavs;
    if (isFavourite) {
      updatedFavs = favourites.filter((city) => city !== currentCityName);
    } else {
      updatedFavs = [...favourites, currentCityName];
    }

    setFavourites(updatedFavs);
    localStorage.setItem("weatherFavs", JSON.stringify(updatedFavs));
  };

  const getDailyForecast = (list: ForecastItem[]) => {
    if (!list) return [];

    const dailyData: {
      day: string;
      tempDay: number;
      tempNight: number;
      icon: string;
    }[] = [];

    list.forEach((item) => {
      if (item.dt_txt.includes("12:00:00")) {
        dailyData.push({
          day: new Date(item.dt * 1000).toLocaleDateString("pl-PL", {
            weekday: "short",
          }),
          tempDay: Math.round(item.main.temp_max),
          tempNight: Math.round(item.main.temp_min),
          icon: `http://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
        });
      }
    });
    return dailyData;
  };

  let weatherContent = null;

  if (loading) {
    weatherContent = (
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        Ładowanie danych...
      </p>
    );
  } else if (error) {
    weatherContent = (
      <p style={{ textAlign: "center", color: "red", marginTop: "2rem" }}>
        Błąd: {error}
      </p>
    );
  } else if (!weatherData) {
    weatherContent = (
      <p style={{ textAlign: "center", marginTop: "2rem", color: "#64748b" }}>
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

  return (
    <div className="weather-app">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
        isFavourite={isFavourite}
        onToggleFavourite={toggleFavourite}
        cityLoaded={!!currentCityName}
      />
      <main className="main">
        <div className="main-content">{weatherContent}</div>

        <div className="FavouriteCities-List">{favouriteContent}</div>
      </main>
    </div>
  );
}
