import {
  convertTemperature,
  convertWind,
  convertPrecipitation,
  getTemperatureSymbol,
  getWindSymbol,
  getPrecipitationSymbol,
} from "../utils/unitConversions";

function WeatherDetails({ weather, units }) {
  const current = weather.current;

  const weatherDetails = [
    {
      title: "Feels Like",
      value: `${convertTemperature(
        current.apparent_temperature,
        units.temperature,
      )}${getTemperatureSymbol(units.temperature)}`,
    },
    {
      title: "Humidity",
      value: `${current.relative_humidity_2m}%`,
    },
    {
      title: "Wind",
      value: `${convertWind(
        current.wind_speed_10m,
        units.wind,
      )} ${getWindSymbol(units.wind)}`,
    },
    {
      title: "Precipitation",
      value: `${convertPrecipitation(
        current.precipitation,
        units.precipitation,
      )} ${getPrecipitationSymbol(units.precipitation)}`,
    },
  ];

  return (
    <section className="grid grid-cols-2 sm:grid-cols-4 gap-[1.6rem]">
      {weatherDetails.map((item) => (
        <article
          key={item.title}
          className="rounded-[1rem] border border-[var(--Neutral-700)] bg-[var(--Neutral-800)] p-[2rem] flex flex-col gap-[1rem]"
        >
          <h3 className="text-[160%] font-medium text-[var(--Neutral-200)]">
            {item.title}
          </h3>

          <p className="text-[2rem] sm:text-[2.2rem]">{item.value}</p>
        </article>
      ))}
    </section>
  );
}

export default WeatherDetails;
