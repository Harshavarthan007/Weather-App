import { useState, useEffect } from "react";
import Search from "./Search";
import WeatherCard from "./WeatherCard";
import { getWeather } from "./weatherApi";
import { getBackground } from "./getBackground";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city) => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const data = await getWeather(city);
      console.log("API DATA:", data); // 

      if (data.error) {
        setError(data.error);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        setLoading(true);

        try {
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_API_KEY}&units=metric`
          );

          const data = await res.json();
          console.log("LOCATION DATA:", data); 

          if (data.cod !== 200) {
            setError(data.message);
          } else {
            setWeather(data);
          }
        } catch (err) {
          setError("Location fetch failed");
        }

        setLoading(false);
      });
    }
  }, []);

  const bgImage = getBackground(weather);

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Search onSearch={fetchWeather} />
      <WeatherCard data={weather} loading={loading} error={error} />

      {weather &&
        (weather.weather[0].main.toLowerCase().includes("rain") ||
          weather.weather[0].main.toLowerCase().includes("drizzle")) && (
          <div className="rain"></div>
        )}
    </div>
  );
}

export default App;