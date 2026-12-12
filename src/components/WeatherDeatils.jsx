const weatherDetails = [
  {
    title: "Feels Like",
    getValue: (current) => `${Math.round(current.apparent_temperature)}°`,
  },
  {
    title: "Humidity",
    getValue: (current) => `${current.relative_humidity_2m}%`,
  },
  {
    title: "Wind",
    getValue: (current) => `${Math.round(current.wind_speed_10m)} km/h`,
  },
  {
    title: "Precipitation",
    getValue: (current) => `${current.precipitation} mm`,
  },
];

function WeatherDetails({ weather }) {
  const current = weather.current;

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

          <p className="text-[2rem] sm:text-[2.2rem]">
            {item.getValue(current)}
          </p>
        </article>
      ))}
    </section>
  );
}

export default WeatherDetails;
