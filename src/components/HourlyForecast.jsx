import {
  convertTemperature,
  getTemperatureSymbol,
} from "../utils/unitConversions";

import { useState } from "react";

const getWeatherIcon = (code) => {
  if (code === 0) return "/images/icon-sunny.webp";

  if (code === 1 || code === 2) {
    return "/images/icon-partly-cloudy.webp";
  }

  if (code === 3) return "/images/icon-overcast.webp";

  if ([45, 48].includes(code)) {
    return "/images/icon-overcast.webp";
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return "/images/icon-rain.webp";
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return "/images/icon-rain.webp";
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return "/images/icon-snow.webp";
  }

  if ([95, 96, 99].includes(code)) {
    return "/images/icon-storm.webp";
  }

  return "/images/icon-overcast.webp";
};

function HourlyForecast({ weather, units }) {
  const [selectedDay, setSelectedDay] = useState("");

  if (!weather?.hourly || !weather?.daily) return null;

  const dailyDates = weather.daily.time;

  const activeDay = selectedDay || dailyDates[0];

  const dayHours = weather.hourly.time
    .map((time, index) => ({
      time,
      icon: getWeatherIcon(weather.hourly.weather_code[index]),
      temp: convertTemperature(
        weather.hourly.temperature_2m[index],
        units.temperature,
      ),
    }))
    .filter((item) => item.time.startsWith(activeDay));

  const visibleHours = dayHours.filter((item) => {
    const hour = Number(item.time.slice(11, 13));
    return hour >= 8 && hour <= 22 && hour % 2 === 0;
  });

  const forecastHours = visibleHours;

  const formatHour = (time) => {
    const hour = Number(time.slice(11, 13));

    if (hour === 0) return "12 AM";
    if (hour < 12) return `${hour} AM`;
    if (hour === 12) return "12 PM";

    return `${hour - 12} PM`;
  };

  const formatDay = (date) => {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
    });
  };

  return (
    <section className="rounded-[2rem] bg-[var(--Neutral-800)] p-[2.4rem]">
      <div className="mb-[2.4rem] flex items-center justify-between">
        <h2 className="text-[1.6rem] font-bold">Hourly Forecast</h2>

        <div className="relative">
          <select
            value={activeDay}
            onChange={(event) => setSelectedDay(event.target.value)}
            className="flex w-[115%] max-w-[10rem] appearance-none items-center rounded-[0.8rem] bg-[var(--Neutral-600)] px-[1.2rem] py-[0.8rem] pr-[1rem] text-[1.2rem] text-white outline-none"
          >
            {dailyDates.map((date) => (
              <option key={date} value={date}>
                {formatDay(date)}
              </option>
            ))}
          </select>

          <img
            src="/images/icon-dropdown.svg"
            alt=""
            className="pointer-events-none absolute right-[0.3rem] top-1/2 h-[1.2rem] w-[1.2rem] -translate-y-1/2"
          />
        </div>
      </div>

      <div className="flex flex-col gap-[1.2rem]">
        {forecastHours.map((item) => (
          <article
            key={item.time}
            className="flex items-center justify-between rounded-[1.2rem] border border-[var(--Neutral-600)] px-[1.6rem] py-[1.2rem]"
          >
            <span className="text-[1.6rem] text-[var(--Neutral-200)]">
              {formatHour(item.time)}
            </span>

            <div className="flex items-center gap-[1.2rem]">
              <img src={item.icon} alt="" className="h-[3.2rem] w-[3.2rem]" />

              <span className="flex items-start text-[1.8rem] font-semibold">
                {item.temp}
                <sup className="text-[1rem] mt-[1.2rem]">
                  {getTemperatureSymbol(units.temperature)}
                </sup>
              </span>
            </div>
          </article>
        ))}

        {forecastHours.length === 0 && (
          <p className="text-[1.6rem] text-[var(--Neutral-200)]">
            No hourly forecast available.
          </p>
        )}
      </div>
    </section>
  );
}

export default HourlyForecast;
