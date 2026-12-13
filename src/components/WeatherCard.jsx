import {
  convertTemperature,
  getTemperatureSymbol,
} from "../utils/unitConversions";

function WeatherCard({ city, weather, units }) {
  const current = weather.current;

  function getWeatherInfo(code) {
    if (code === 0) return "Clear Sky";
    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";
    if (code === 45 || code === 48) return "Fog";
    if ([51, 53, 55].includes(code)) return "Drizzle";
    if ([61, 63, 65].includes(code)) return "Rain";
    if ([71, 73, 75].includes(code)) return "Snow";
    if ([80, 81, 82].includes(code)) return "Rain Showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Unknown Weather";
  }

  function getWeatherIcon(code) {
    if (code === 0) return "images/icon-sunny.webp";
    if ([1, 2].includes(code)) return "images/icon-partly-cloudy.webp";
    if (code === 3) return "images/icon-overcast.webp";
    if ([45, 48].includes(code)) return "images/icon-fog.webp";
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
      return "/images/icon-rain.webp";
    }
    if ([71, 73, 75].includes(code)) return "images/icon-snow.webp";
    if ([95, 96, 99].includes(code)) return "images/icon-storm.webp";

    return "images/icon-sunny.webp";
  }

  const temperature = convertTemperature(
    weather.current.temperature_2m,
    units.temperature,
  );

  const temperatureSymbol = getTemperatureSymbol(units.temperature);
  const weatherCode = current.weather_code;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="weather-card flex items-center justify-between rounded-[2rem] bg-[var(--Blue-500)] p-[3.2rem]">
      <div>
        <h2 className="text-[2.4rem] font-bold">
          {city.name}, {city.country}
        </h2>

        <p className="mt-[0.8rem] text-[1.6rem]">{today}</p>
      </div>

      <div className="flex items-center">
        <img
          src={getWeatherIcon(weatherCode)}
          alt={getWeatherInfo(weatherCode)}
          className="w-[16rem]"
        />

        <p className="mt-[2.4rem] text-[7.2rem] font-bold">
          <span className="flex items-start">
            {temperature}
            <sup className="mt-[3.5rem] text-[2rem]">{temperatureSymbol}</sup>
          </span>
        </p>
      </div>
    </section>
  );
}

export default WeatherCard;
