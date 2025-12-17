import React from "react";

export default function ForecastCard({ data }) {
  if (!data || !data.weather || !data.main || !data.dt_txt) return null;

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

  const date = new Date(data.dt_txt);
  const dayName = date.toLocaleDateString("en-US", { weekday: "short" });

  return (
    <div className="forecast-card">
      <p>{dayName}</p>
      <img src={getIcon(data.weather[0].main)} alt={data.weather[0].main} className="forecast-icon" />
      <h4>{Math.round(data.main.temp)}°C</h4>
      <p>{data.weather[0].main}</p>
    </div>
  );
}
