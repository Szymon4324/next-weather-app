interface DayForecast {
  day: string;
  tempDay: number;
  tempNight: number;
  icon: string;
}

interface WeeklyForecastProps {
  data: DayForecast[];
}

export default function WeeklyForecast({ data }: WeeklyForecastProps) {
  if (data.length === 0) return null;

  return (
    <section className="weekly-forecast-section">
      <h2 className="section-title">Prognoza na 5 dni</h2>
      <div className="forecast-grid">
        {data.map((forecast, index) => (
          <div key={index} className="forecast-card">
            <h3 className="forecast-day" style={{textTransform: "capitalize"}}>{forecast.day}</h3>
            <img src={forecast.icon} alt="ikona" className="forecast-icon-img" style={{width: '64px', height: '64px'}} />
            <div className="forecast-temps">
              <span className="temp-day">{forecast.tempDay}°</span>
              <span className="temp-night">{forecast.tempNight}°</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}