import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDeatils";
import DailyForecast from "./components/DailyForecast";
import HourlyForecast from "./components/HourlyForecast";
import { useState, useEffect } from "react";

import { searchCity, getWeather } from "./services/weatherApi";

function App() {
  const [cityName, setCityName] = useState("Berlin");
  const [searchInput, setSearchInput] = useState("");
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather(city) {
    try {
      setLoading(true);
      setError("");

      const cityData = await searchCity(city);

      console.log(cityData);

      const weatherData = await getWeather(
        cityData.latitude,
        cityData.longitude,
      );

      setCity(cityData);
      setWeather(weatherData);
      setCityName(cityData.name);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeather("Berlin");
  }, []);

  function handleSearch(event) {
    event.preventDefault();

    const value = searchInput.trim();

    if (!value) return;

    fetchWeather(value);
    setSearchInput("");
  }

  return (
    <main className="min-h-screen px-[2.4rem] py-[3.2rem]">
      <div className="container">
        <Navbar />

        <section className="mt-[7.2rem]">
          <h1 className="section-title">How’s the sky looking today?</h1>

          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for a city..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </form>
          {loading && (
            <p className="mt-[2rem] ml-[1rem] text-[1.6rem]">
              Loading weather data...
            </p>
          )}

          {error && (
            <p className="error-message mt-[2rem] ml-[1rem] text-[1.6rem]">
              {error}
            </p>
          )}

          {city && !loading && !error && (
            <p className="mt-[2rem] ml-[1rem] text-[1.6rem]">
              Weather for {city.name}, {city.country}
            </p>
          )}
        </section>
        {weather && (
          <section className="mt-[4.8rem] grid grid-cols-1 items-start gap-[2.4rem] sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div className="flex min-w-0 flex-col gap-[2.4rem]">
              <WeatherCard />
              <WeatherDetails />
              <DailyForecast />
            </div>

            <div className="min-w-0">
              <HourlyForecast />
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
