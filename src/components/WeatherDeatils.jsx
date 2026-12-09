const weatherDetails = [
  {
    title: "Feels Like",
    value: "18°",
  },
  {
    title: "Humidity",
    value: "46%",
  },
  {
    title: "Wind",
    value: "14 km/h",
  },
  {
    title: "Precipitation",
    value: "0 mm",
  },
];

function WeatherDetails() {
  return (
    <section className="grid grid-cols-2 sm-grid-cols-4 gap-[1.6rem]">
      {weatherDetails.map((item) => (
        <article
          key={item.title}
          className="rounded-[1rem] border border-[var(--Neutral-700)] bg-[var(--Neutral-800)] p-[2rem] flex flex-col gap-[1rem]"
        >
          <h3 className="text-[1.6rem] font-medium text-[var(--Neutral-200)]">
            {item.title}
          </h3>

          <p className="text-[2.2rem] sm-text-[3.2rem] font-semibold">
            {item.value}
          </p>
        </article>
      ))}
    </section>
  );
}

export default WeatherDetails;
