"use client";

import { useState } from "react";

export interface AppSettings {
  unit: "celsius" | "fahrenheit";
  windSpeed: "kmh" | "mph";
  theme: "light" | "dark";
  notifications: boolean;
  defaultCity: string;
}

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("weather_app_settings");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Błąd odczytu ustawień z localStorage", e);
        }
      }
    }
    return {
      unit: "celsius",
      windSpeed: "kmh",
      theme: "light",
      notifications: true,
      defaultCity: "Warszawa",
    };
  });

  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings((prev) => {
      const newSettings = { ...prev, [key]: value };
      localStorage.setItem("weather_app_settings", JSON.stringify(newSettings));
      return newSettings;
    });
  };

  const formatTemp = (tempInCelsius: number): string => {
    if (settings.unit === "fahrenheit") {
      const fahrenheit = Math.round((tempInCelsius * 9) / 5 + 32);
      return `${fahrenheit}°F`;
    }
    return `${Math.round(tempInCelsius)}°C`;
  };

  const formatWind = (windInKmh: number): string => {
    if (settings.windSpeed === "mph") {
      const mph = Math.round(windInKmh * 0.621371);
      return `${mph} mph`;
    }
    return `${Math.round(windInKmh)} km/h`;
  };

  return {
    settings,
    updateSetting,
    formatTemp,
    formatWind,
  };
}