import { useState, FormEvent, useEffect, useCallback, useRef } from "react";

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
    feels_like: number;
  };
  weather: {
    icon: string;
  }[];
  pop: number;
  aqi?: number; 
}

export interface WeatherAlertInfo {
  sender_name: string;
  event: string;
  start: number;
  end: number;
  description: string;
  tags?: string[];
}

export interface WeatherApiResponse {
  current: WeatherInfo;
  forecast: {
    list: ForecastItem[];
  };
  alerts?: WeatherAlertInfo[];
}

export interface CitySuggestion {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

export function useWeather() {
  const [searchQuery, setSearchQuery] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherApiResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [favourites, setFavourites] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [dropdown, setDropdown] = useState(false);

  const lastFetchedCity = useRef("");
  const skipSuggestionFetch = useRef(false);

  const fetchSuggestions = async (query: string) => {
    if (query.trim().length < 3) {
      setSuggestions([]);
      setDropdown(false);
      return;
    }

    try {
      const res = await fetch(`/api/suggestions?city=${query}`);
      const data = await res.json();
      setSuggestions(Array.isArray(data) ? data : []);
      setDropdown(true);
    } catch (err) {
      console.error("Błąd podczas pobierania podpowiedzi", err);
    }
  };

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

  const fetchWeatherByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError("");
    setWeatherData(null);

    try {
      const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Nie udało się pobrać danych dla Twojej lokalizacji",
        );
      }

      lastFetchedCity.current = data.current.name;
      skipSuggestionFetch.current = true;
      setSearchQuery(data.current.name);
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

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setError("Twoja przeglądarka nie wspiera geolokalizacji.");
      return;
    }

    setDropdown(false);
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      (err) => {
        setLoading(false);
        let errorMessage =
          "Nie udało się pobrać Twojej lokalizacji. Sprawdź uprawnienia.";
        if (err.code === err.TIMEOUT) {
          errorMessage =
            "Przekroczono czas oczekiwania na ustalenie lokalizacji (timeout).";
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          errorMessage =
            "Informacje o lokalizacji są niedostępne w tej chwili.";
        }
        setError(errorMessage);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  };

  useEffect(() => {
    if (skipSuggestionFetch.current) {
      skipSuggestionFetch.current = false;
      return;
    }

    if (searchQuery.trim().length < 3) return;

    const timer = setTimeout(() => {
      fetchSuggestions(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetchWeather(searchQuery);
    setDropdown(false);
  };

  const handleSuggestion = (city: CitySuggestion) => {
    skipSuggestionFetch.current = true;
    setSearchQuery(city.name);
    fetchWeather(city.name);
    setDropdown(false);
  };

  const handleSelectFavourite = (city: string) => {
    skipSuggestionFetch.current = true;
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

  return {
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
  };
}

export const getDailyForecast = (list: ForecastItem[]) => {
  if (!list) return [];

  const dailyDataMap = new Map<
    string,
    {
      day: string;
      tempDay: number;
      tempNight: number;
      icon: string;
      pop: number;
      feelsLike: number;
    }
  >();

  list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];

    if (!dailyDataMap.has(date)) {
      dailyDataMap.set(date, {
        day: new Date(item.dt * 1000).toLocaleDateString("pl-PL", {
          weekday: "short",
        }),
        tempDay: item.main.temp_max,
        tempNight: item.main.temp_min,
        icon: item.weather[0].icon,
        pop: item.pop * 100,
        feelsLike: item.main.feels_like,
      });
    }

    const dayEntry = dailyDataMap.get(date);

    if (dayEntry) {
      if (item.main.temp_max > dayEntry.tempDay)
        dayEntry.tempDay = item.main.temp_max;
      if (item.main.temp_min < dayEntry.tempNight)
        dayEntry.tempNight = item.main.temp_min;

      if (item.dt_txt.includes("12:00:00")) {
        dayEntry.icon = item.weather[0].icon;
        dayEntry.pop = item.pop * 100;
        dayEntry.feelsLike = item.main.feels_like;
      }
    }
  });

  return Array.from(dailyDataMap.values())
    .map((item) => ({
      day: item.day,
      tempDay: Math.round(item.tempDay),
      tempNight: Math.round(item.tempNight),
      icon: item.icon,
      pop: Math.round(item.pop),
      feelsLike: Math.round(item.feelsLike),
    }))
    .slice(0, 5);
};
