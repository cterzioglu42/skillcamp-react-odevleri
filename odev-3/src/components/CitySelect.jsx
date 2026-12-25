import { cities } from "../cities.js";
import { useWeather } from "../context/WeatherContext.jsx";

export default function CitySelect() {
  const { city, setCity } = useWeather();
  const sorted = [...cities].sort((a, b) => a.name.localeCompare(b.name, "tr"));

  return (
    <header>
      <h1>{city} Hava Durumu</h1>
      <select aria-label="Şehir seçin" value={city} onChange={(e) => setCity(e.target.value)}>
        {sorted.map((c) => (
          <option key={c.name}>{c.name}</option>
        ))}
      </select>
    </header>
  );
}
