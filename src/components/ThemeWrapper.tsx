"use client";

import React, { useEffect, useState } from "react";
import { useSettings } from "@/app/hooks/useSettings";

export default function ThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { settings } = useSettings();
  const [mounted, setMounted] = useState(false);
  const [activeTheme, setActiveTheme] = useState(settings?.theme);

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
  }, []);

  useEffect(() => {
    if (settings?.theme) {
      setTimeout(() => {
        setActiveTheme(settings.theme);
      }, 0);
    }
  }, [settings?.theme]);

  useEffect(() => {
    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent;
      setActiveTheme(customEvent.detail);
    };

    window.addEventListener("themeChanged", handleThemeChange);
    return () => window.removeEventListener("themeChanged", handleThemeChange);
  }, []);

  if (!mounted) {
    return <div className="weather-app">{children}</div>;
  }

  return (
    <div
      className={`weather-app ${activeTheme === "dark" ? "dark-theme" : ""}`}
    >
      {children}
    </div>
  );
}
