function WeatherCard({ weather }) {
  return (
    <div className="card">
      <h2>
        📍 {weather.name}, {weather.sys.country}
      </h2>

      <h1>{Math.round(weather.main.temp)}°C</h1>

      <h3>{weather.weather[0].main}</h3>

      <div className="weather-details">
        <p>🌡 Feels Like: {Math.round(weather.main.feels_like)}°C</p>

        <p>💧 Humidity: {weather.main.humidity}%</p>

        <p>🌬 Wind Speed: {weather.wind.speed} km/h</p>

        <p>⬇ Min Temp: {Math.round(weather.main.temp_min)}°C</p>

        <p>⬆ Max Temp: {Math.round(weather.main.temp_max)}°C</p>
      </div>
    </div>
  );
}

export default WeatherCard;