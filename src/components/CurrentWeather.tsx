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

export default function CurrentWeather({ data }: CurrentWeatherProps) {
  const city = data.name;
  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const description = data.weather[0].description;
  const iconUrl = `http://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  const wind = Math.round(data.wind.speed * 3.6);
  const humidity = data.main.humidity;
  const pressure = data.main.pressure;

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
          <img src={iconUrl} alt="ikona pogody" className="weather-icon-img" />
          <span className="temperature-large">{temp}°C</span>
        </div>
        <p
          className="weather-description"
          style={{ textTransform: "capitalize" }}
        >
          {description}
        </p>
      </div>

      <div className="weather-details">
        <div className="detail-row">
          <span className="detail-label">Odczuwalna:</span>
          <span className="detail-value">{feelsLike}°C</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Wiatr:</span>
          <span className="detail-value">{wind} km/h</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Wilgotność:</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Ciśnienie:</span>
          <span className="detail-value">{pressure} hPa</span>
        </div>
      </div>
    </section>
  );
}
