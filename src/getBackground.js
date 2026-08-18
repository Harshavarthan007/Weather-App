import sunny from "./assets/sunny.jpg";
import cloudy from "./assets/cloudy.jpg";
import rainy from "./assets/rainy.jpg";
import snow from "./assets/snow.jpg";
import fog from "./assets/fog.jpg";
import thunder from "./assets/thunder.jpg";
import bg from "./assets/bg.jpg";

export const getBackground = (weather) => {
  if (!weather) return bg;

  const main = weather.weather[0].main.toLowerCase();

  if (main.includes("clear")) return sunny;
  if (main.includes("cloud")) return cloudy;
  if (main.includes("rain") || main.includes("drizzle")) return rainy;
  if (main.includes("snow")) return snow;
  if (
    main.includes("mist") ||
    main.includes("fog") ||
    main.includes("haze") ||
    main.includes("smoke")
  )
    return fog;
  if (main.includes("thunderstorm")) return thunder;

  return bg;
};