import React, { useState } from "react";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import ForecastCard from "./ForecastCard";

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "aaabff3b800ce2e8e55cb6de62fad7f7";

  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const weatherData = await weatherRes.json();
      if (weatherData.cod !== 200) throw new Error(weatherData.message);

      setWeather({
        city: weatherData.name,
        temp: Math.round(weatherData.main.temp),
        condition: weatherData.weather[0].main,
      });

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();
      if (forecastData.cod !== "200") throw new Error("Forecast not available");

      const dailyForecast = forecastData.list.filter((_, index) => index % 8 === 0);
      setForecast(dailyForecast);
    } catch (err) {
      setError("City not found or API error");
      setWeather(null);
      setForecast([]);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-app">
      <h2>🌤️ Live Weather App</h2>
      <SearchBar onSearch={fetchWeather} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
      {forecast.length > 0 && (
        <div className="forecast-container">
          <h3>5-Day Forecast</h3>
          <div className="forecast-grid">
            {forecast.map((day, index) => (
              <ForecastCard key={index} data={day} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
