import {
  convertTemperature,
  getTemperatureSymbol,
} from "../utils/unitConversions";

const getWeatherIcon = (code) => {
  if (code === 0) return "images/icon-sunny.webp";

  if (code === 1 || code === 2) {
    return "images/icon-partly-cloudy.webp";
  }

  if (code === 3) return "images/icon-overcast.webp";

  if (code === 45 || code === 48) {
    return "images/icon-fog.webp";
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return "images/icon-drizzle.webp";
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return "images/icon-rain.webp";
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return "images/icon-snow.webp";
  }

  if ([95, 96, 99].includes(code)) {
    return "images/icon-storm.webp";
  }

  return "images/icon-overcast.webp";
};

function DailyForecast({ weather, units }) {
  if (!weather?.daily) return null;

  const forecast = weather.daily.time.map((date, index) => ({
    day: new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "short",
    }),
    icon: getWeatherIcon(weather.daily.weather_code[index]),
    max: convertTemperature(
      weather.daily.temperature_2m_max[index],
      units.temperature,
    ),
    min: convertTemperature(
      weather.daily.temperature_2m_min[index],
      units.temperature,
    ),
  }));

  return (
    <section>
      <h2 className="mb-[2rem] text-[2.4rem] font-bold">7-Day Forecast</h2>

      <div className="grid grid-cols-3 gap-[1.2rem] sm:grid-cols-4 lg:grid-cols-7">
        {forecast.map((item) => (
          <article
            key={item.day}
            className="flex flex-col items-center gap-[1.6rem] rounded-[1.6rem] border border-[var(--Neutral-700)] bg-[var(--Neutral-800)] px-[1rem] py-[2rem]"
          >
            <p className="text-[1.6rem] font-medium">{item.day}</p>

            <img src={item.icon} alt="" className="h-[4.8rem] w-[5.8rem]" />

            <div className="daily-forecast flex w-full justify-between text-[1.4rem]">
              <span className="flex items-start">
                {item.max}
                <sup className="text-[0.8rem] mt-[1rem]">
                  {getTemperatureSymbol(units.temperature)}
                </sup>
              </span>

              <span className="flex items-start text-[var(--Neutral-300)]">
                {item.min}
                <sup className=" text-[0.8rem] mt-[1rem]">
                  {getTemperatureSymbol(units.temperature)}
                </sup>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default DailyForecast;
