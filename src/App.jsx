import { useState } from "react";
import './App.css'

export default function App() {
  const [city, setCity] = useState();
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async (e) => {
    e.preventDefault();
    if (!city) return;

    setError("");
    setWeatherData(null);

    try {
      const response = await fetch(`http://localhost:8000/api/weather/${city}`);
      const data = await response.json();

      if (response.ok && !data.error) {
        setWeatherData(data);
      } else {
        setError("City not found. Please try again.");
      }
    } catch (err) {
      console.log(err);
      setError("Could not connect to the server.");
    }
  };

  return (
    <div className="app-container">
      <h1>Climio</h1>

      <form onSubmit={fetchWeather} className="search-form">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          className="search-input"
        />
        <button type="submit" className="search-button">
          Get Weather
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}

      {weatherData && (
        <div>
          <h2>
            {weatherData.name}, {weatherData.sys.country}
          </h2>
          <p className="temperature">{Math.round(weatherData.main.temp)}°C</p>
          <p className="description">{weatherData.weather[0].description}</p>

          <div className="details">
            <p>
              Humidity: <strong>{weatherData.main.humidity}%</strong>
            </p>
            <p>
              Wind: <strong>{weatherData.wind.speed} m/s</strong>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
