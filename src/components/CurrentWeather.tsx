import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  Cloudy,
  CloudDrizzle,
  CloudRain,
  CloudLightning,
  CloudSnow,
  CloudFog,
} from "lucide-react";
import { useSettings } from "@/app/hooks/useSettings"; 

export interface CurrentWeatherInfo {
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

interface CurrentWeatherProps {
  data: CurrentWeatherInfo;
}

const getWeatherIcon = (iconCode: string, size = 64) => {
  switch (iconCode) {
    case "01d": return <Sun size={size} color="#fbbf24" />;
    case "01n": return <Moon size={size} color="#94a3b8" />;
    case "02d": return <CloudSun size={size} color="#fcd34d" />;
    case "02n": return <CloudMoon size={size} color="#94a3b8" />;
    case "03d":
    case "03n": return <Cloud size={size} color="#cbd5e1" />;
    case "04d":
    case "04n": return <Cloudy size={size} color="#94a3b8" />;
    case "09d":
    case "09n": return <CloudDrizzle size={size} color="#60a5fa" />;
    case "10d":
    case "10n": return <CloudRain size={size} color="#3b82f6" />;
    case "11d":
    case "11n": return <CloudLightning size={size} color="#a855f7" />;
    case "13d":
    case "13n": return <CloudSnow size={size} color="#e2e8f0" />;
    case "50d":
    case "50n": return <CloudFog size={size} color="#94a3b8" />;
    default: return <Sun size={size} color="#fbbf24" />;
  }
};

export default function CurrentWeather({ data }: CurrentWeatherProps) {
  const { formatTemp, formatWind } = useSettings(); 

  const city = data.name;
  const description = data.weather[0].description;
  const iconCode = data.weather[0].icon;
  const humidity = data.main.humidity;
  const pressure = data.main.pressure;

  const windInKmh = data.wind.speed * 3.6; 

  const dateStr = new Date().toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="current-weather">
      <div className="current-main">
        <h1 className="city-name">{city}</h1>
        <p className="current-date" style={{ textTransform: "capitalize" }}>
          {dateStr}
        </p>
        <div className="temperature-container">
          {getWeatherIcon(iconCode, 72)}
          <span className="temperature-large"> {formatTemp(data.main.temp)}</span>
        </div>
        <p className="weather-description" style={{ textTransform: "capitalize" }}>
          {description}
        </p>
      </div>

      <div className="weather-details">
        <div className="detail-row">
          <span className="detail-label">Odczuwalna:</span>
          <span className="detail-value"> {formatTemp(data.main.feels_like)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Wiatr:</span>
          <span className="detail-value"> {formatWind(windInKmh)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Wilgotność:</span>
          <span className="detail-value"> {humidity}%</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Ciśnienie:</span>
          <span className="detail-value"> {pressure} hPa</span>
        </div>
      </div>
    </section>
  );
}