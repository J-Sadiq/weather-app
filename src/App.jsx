import { useState, useEffect, useRef } from "react";

import Navbar from "./components/Navbar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDeatils";
import DailyForecast from "./components/DailyForecast";
import HourlyForecast from "./components/HourlyForecast";
import SearchBar from "./components/SearchBar";

import { searchCity, getWeather } from "./services/weatherApi";
import WeatherSkeleton from "./components/WeatherSkelton";

function App() {
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const weatherRequestRef = useRef(0);

  const [units, setUnits] = useState({
    temperature: "celsius",
    wind: "kmh",
    precipitation: "mm",
  });

  async function fetchWeather(cityName) {
    const requestId = ++weatherRequestRef.current;

    try {
      setLoading(true);
      setError("");

      const cityData = await searchCity(cityName);

      const weatherData = await getWeather(
        cityData.latitude,
        cityData.longitude,
      );

      if (requestId !== weatherRequestRef.current) return;

      setCity(cityData);
      setWeather(weatherData);
    } catch (err) {
      if (requestId !== weatherRequestRef.current) return;

      setError(err.message || "Something went wrong.");
    } finally {
      if (requestId === weatherRequestRef.current) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    fetchWeather("Herat");
  }, []);

  // Handle city search from SearchBar
  async function handleCitySearch(cityName, selectedCity = null) {
    const requestId = ++weatherRequestRef.current;

    try {
      setLoading(true);
      setError("");

      const cityData = selectedCity || (await searchCity(cityName));

      const weatherData = await getWeather(
        cityData.latitude,
        cityData.longitude,
      );

      if (requestId !== weatherRequestRef.current) return;

      setCity(cityData);
      setWeather(weatherData);
    } catch (err) {
      if (requestId !== weatherRequestRef.current) return;

      setError(err.message || "Something went wrong.");
    } finally {
      if (requestId === weatherRequestRef.current) {
        setLoading(false);
      }
    }
  }

  return (
    <main className="min-h-screen px-[2.4rem] py-[3.2rem]">
      <div className="container">
        <Navbar units={units} onChange={setUnits} />

        <section className="mt-[7.2rem]">
          <h1 className="section-title">
            {city && !loading && !error
              ? "Weather for " + city.name + ", " + city.country
              : "How’s the sky looking today?"}
          </h1>

          <SearchBar onSearch={handleCitySearch} loading={loading} />
          {error && (
            <p className="error-message mt-[2rem] ml-[1rem] text-[1.6rem]">
              {error}
            </p>
          )}
        </section>

        {loading ? (
          <WeatherSkeleton />
        ) : (
          weather && (
            <section className="mt-[4.8rem] grid grid-cols-1 items-start gap-[2.4rem] sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <div className="flex min-w-0 flex-col gap-[2.4rem]">
                <WeatherCard city={city} weather={weather} units={units} />
                <WeatherDetails weather={weather} units={units} />
                <DailyForecast weather={weather} units={units} />
              </div>

              <div className="min-w-0">
                <HourlyForecast weather={weather} units={units} />
              </div>
            </section>
          )
        )}
      </div>
    </main>
  );
}

export default App;
