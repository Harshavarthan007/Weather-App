import Loader from "./Loader";
import sunnyIcon from "./assets/icons/sunny.png";
import cloudyIcon from "./assets/icons/cloudy.png";
import rainIcon from "./assets/icons/rain.png";
import snowIcon from "./assets/icons/snow.png";
import fogIcon from "./assets/icons/fog.png";
import thunderIcon from "./assets/icons/thunder.png";

function WeatherCard({ data, loading, error }) {
  if (loading) return <Loader />;
  if (error) return <p className="loader">{error}</p>;
  if (!data) return null;

  const main = data.weather[0].main.toLowerCase();
  let iconImg = "";

  if (main.includes("clear")) iconImg = sunnyIcon;
  else if (main.includes("cloud")) iconImg = cloudyIcon;
  else if (main.includes("rain") || main.includes("drizzle")) iconImg = rainIcon;
  else if (main.includes("snow")) iconImg = snowIcon;
  else if (
    main.includes("mist") ||
    main.includes("fog") ||
    main.includes("haze") ||
    main.includes("smoke")
  )
    iconImg = fogIcon;
  else if (main.includes("thunderstorm")) iconImg = thunderIcon;

  return (
    <div className="card">
      <h2 className="city">{data.name}</h2>

      <div className="icon">
        <img src={iconImg} alt="weather" />
      </div>

      <h1 className="temp">{data.main.temp}°C</h1>
      <p className="condition">{data.weather[0].main}</p>

      <div className="details">
        <div className="detail-box">
          <span>💧</span>
          <p>{data.main.humidity}%</p>
          <small>Humidity</small>
        </div>

        <div className="detail-box">
          <span>🌬️</span>
          <p>{data.wind.speed} m/s</p>
          <small>Wind</small>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;