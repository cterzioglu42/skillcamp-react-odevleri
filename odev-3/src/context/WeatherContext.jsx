import { createContext, useContext, useEffect, useState } from "react";
import { cities } from "../cities.js";

const WeatherContext = createContext(null);
export const useWeather = () => useContext(WeatherContext);

export function WeatherProvider({ children }) {
  const [city, setCity] = useState("Ankara");
  const [state, setState] = useState({ days: [], loading: true, error: "" });

  useEffect(() => {
    const { lat, lon } = cities.find((c) => c.name === city);
    const controller = new AbortController();
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FIstanbul&forecast_days=7";

    setState({ days: [], loading: true, error: "" });
    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then(({ daily }) => {
        const days = daily.time.map((date, i) => ({
          date,
          code: daily.weather_code[i],
          max: Math.round(daily.temperature_2m_max[i]),
          min: Math.round(daily.temperature_2m_min[i]),
        }));
        setState({ days, loading: false, error: "" });
      })
      .catch((error) => {
        if (error.name !== "AbortError") setState({ days: [], loading: false, error: "Hava durumu alınamadı." });
      });

    return () => controller.abort();
  }, [city]);

  return <WeatherContext.Provider value={{ city, setCity, ...state }}>{children}</WeatherContext.Provider>;
}
