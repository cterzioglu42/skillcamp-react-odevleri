import { useWeather } from "../context/WeatherContext.jsx";
import DayCard from "./DayCard.jsx";

export default function Forecast() {
  const { days, loading, error } = useWeather();

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul className="days">
      {days.map((day, i) => (
        <DayCard key={day.date} day={day} today={i === 0} />
      ))}
    </ul>
  );
}
