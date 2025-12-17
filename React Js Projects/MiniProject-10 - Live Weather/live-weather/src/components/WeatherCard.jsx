import React from "react";

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const getIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case "clear":
        return "/live-weather/public/weather-icons/clear.png";
      case "clouds":
        return "/live-weather/public/weather-icons/cloud.png";
      case "rain":
        return "/live-weather/public/weather-icons/rain.png";
      case "snow":
        return "/live-weather/public/weather-icons/snow.png";
      case "mist":
        return "/live-weather/public/weather-icons/mist.png";
      default:
        return "/live-weather/public/weather-icons/clear.png";
    }
  };

  return (
    <div className="weather-card">
      <img
        src={getIcon(weather.condition)}
        alt={weather.condition}
        className="weather-icon"
      />
      <h3>{weather.city}</h3>
      <h1>{weather.temp}°C</h1>
      <p>{weather.condition}</p>
    </div>
  );
}
