import React, { useState } from "react";
import "./Weather.css"; 

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "10acfa5e55bf46879d571652250708"; 

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `/weatherapi/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <h1 className="title">Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="search-input"
        />
        <button onClick={fetchWeather} className="search-btn">
          Search
        </button>
      </div>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2 className="city">{weather.location.name}</h2>
          <p className="country">{weather.location.country}</p>
          <img
            src={weather.current.condition.icon}
            alt={weather.current.condition.text}
            className="icon"
          />
          <p className="temp">{weather.current.temp_c}°C</p>
          <p className="condition">{weather.current.condition.text}</p>
          <div className="details">
            <span>💨 {weather.current.wind_kph} kph</span>
            <span>💧 {weather.current.humidity}%</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
