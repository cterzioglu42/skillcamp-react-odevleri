// WMO hava kodları -> görsel
function describe(code) {
  if (code === 0) return ["☀️", "Güneşli"];
  if (code <= 2) return ["⛅", "Parçalı bulutlu"];
  if (code <= 48) return ["☁️", code >= 45 ? "Sisli" : "Bulutlu"];
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return ["❄️", "Karlı"];
  if (code >= 95) return ["⛈️", "Fırtınalı"];
  return ["🌧️", "Yağmurlu"];
}

export default function DayCard({ day, today }) {
  const [icon, label] = describe(day.code);
  const name = new Date(`${day.date}T12:00`).toLocaleDateString("tr-TR", { weekday: "long" });

  return (
    <li className={today ? "day today" : "day"}>
      <strong>{name}</strong>
      <span className="icon" role="img" aria-label={label}>{icon}</span>
      <span>{label}</span>
      <span>
        <b>{day.max}°</b> <small>{day.min}°</small>
      </span>
    </li>
  );
}
