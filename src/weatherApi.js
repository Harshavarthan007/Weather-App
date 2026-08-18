const API_KEY = import.meta.env.VITE_API_KEY;

export const getWeather = async (city) => {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");

    return await res.json();
  } catch (err) {
    return { error: err.message };
  }
};