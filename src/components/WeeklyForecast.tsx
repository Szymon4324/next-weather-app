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

interface DayForecast {
  day: string;
  tempDay: number;
  tempNight: number;
  icon: string;
  pop: number;
  feelsLike: number;
}

interface WeeklyForecastProps {
  data: DayForecast[];
}

const getWeatherIcon = (iconCode: string, size = 64) => {
  switch (iconCode) {
    case "01d":
      return <Sun size={size} color="#fbbf24" />;
    case "01n":
      return <Moon size={size} color="#94a3b8" />;
    case "02d":
      return <CloudSun size={size} color="#fcd34d" />;
    case "02n":
      return <CloudMoon size={size} color="#94a3b8" />;
    case "03d":
    case "03n":
      return <Cloud size={size} color="#cbd5e1" />;
    case "04d":
    case "04n":
      return <Cloudy size={size} color="#94a3b8" />;
    case "09d":
    case "09n":
      return <CloudDrizzle size={size} color="#60a5fa" />;
    case "10d":
    case "10n":
      return <CloudRain size={size} color="#3b82f6" />;
    case "11d":
    case "11n":
      return <CloudLightning size={size} color="#a855f7" />;
    case "13d":
    case "13n":
      return <CloudSnow size={size} color="#e2e8f0" />;
    case "50d":
    case "50n":
      return <CloudFog size={size} color="#94a3b8" />;
    default:
      return <Sun size={size} color="#fbbf24" />;
  }
};

export default function WeeklyForecast({ data }: WeeklyForecastProps) {
  const { formatTemp } = useSettings();

  if (data.length === 0) return null;

  return (
    <section className="weekly-forecast-section">
      <h2 className="section-title">Prognoza na 5 dni</h2>
      <div className="forecast-grid">
        {data.map((forecast, index) => (
          <div key={index} className="forecast-card">
            <h3
              className="forecast-day"
              style={{ textTransform: "capitalize" }}
            >
              {forecast.day}
            </h3>
            <div
              className="forecast-icon"
              style={{
                display: "flex",
                justifyContent: "center",
                margin: "0.5rem 0",
              }}
            >
              {getWeatherIcon(forecast.icon, 48)}
            </div>
            <div className="forecast-temps">
              <span className="temp-day">{formatTemp(forecast.tempDay)}</span>
              <span className="temp-night">
                {formatTemp(forecast.tempNight)}
              </span>
            </div>
            <div
              className="forecast-feels-like"
              style={{
                fontSize: "0.8rem",
                color: "var(--text-muted)",
                fontWeight: 700,
                marginTop: "2px",
              }}
            >
              Odczuwalna: {formatTemp(forecast.feelsLike)}
            </div>
            <div
              className="forecast-pop"
              style={{
                fontSize: "0.85rem",
                color: "#2563eb",
                fontWeight: 800,
                marginTop: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
              }}
            >
              💧 {forecast.pop}%
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
