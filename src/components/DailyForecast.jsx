const forecast = [
  { day: "Tue", icon: "/images/icon-sunny.webp", max: "25°", min: "18°" },
  {
    day: "Wed",
    icon: "/images/icon-partly-cloudy.webp",
    max: "24°",
    min: "17°",
  },
  { day: "Thu", icon: "/images/icon-overcast.webp", max: "21°", min: "15°" },
  { day: "Fri", icon: "/images/icon-rain.webp", max: "19°", min: "13°" },
  { day: "Sat", icon: "/images/icon-rain.webp", max: "18°", min: "12°" },
  {
    day: "Sun",
    icon: "/images/icon-partly-cloudy.webp",
    max: "22°",
    min: "14°",
  },
  { day: "Mon", icon: "/images/icon-sunny.webp", max: "26°", min: "19°" },
];

function DailyForecast() {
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

            <img src={item.icon} alt="" className="h-[4.8rem] w-[4.8rem]" />

            <div className="flex w-full justify-between text-[1.4rem]">
              <span>{item.max}</span>
              <span className="text-[var(--Neutral-300)]">{item.min}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default DailyForecast;
