const hourlyForecast = [
  { time: "3 PM", icon: "/images/icon-partly-cloudy.webp", temp: "20°" },
  { time: "4 PM", icon: "/images/icon-partly-cloudy.webp", temp: "19°" },
  { time: "5 PM", icon: "/images/icon-sunny.webp", temp: "19°" },
  { time: "6 PM", icon: "/images/icon-sunny.webp", temp: "18°" },
  { time: "7 PM", icon: "/images/icon-sunny.webp", temp: "17°" },
  { time: "8 PM", icon: "/images/icon-overcast.webp", temp: "16°" },
  { time: "9 PM", icon: "/images/icon-overcast.webp", temp: "16°" },
  { time: "10 PM", icon: "/images/icon-overcast.webp", temp: "15°" },
];

function HourlyForecast() {
  return (
    <section className="rounded-[2rem] bg-[var(--Neutral-800)] p-[2.4rem]">
      <div className="mb-[2.4rem] flex items-center justify-between">
        <h2 className="text-[2rem] font-bold">Hourly Forecast</h2>

        <button className="flex items-center gap-[0.5rem] rounded-[0.8rem] bg-[var(--Neutral-600)] min-w-[8rem] px-[1.4rem] py-[0.8rem] text-[1.4rem]">
          Tuesday
          <img
            src="/images/icon-dropdown.svg"
            alt=""
            className="h-[1.2rem] w-[1.2rem]"
          />
        </button>
      </div>

      <div className="flex flex-col gap-[1.2rem]">
        {hourlyForecast.map((item) => (
          <article
            key={item.time}
            className="flex items-center justify-between rounded-[1.2rem] border border-[var(--Neutral-600)] px-[1.6rem] py-[1.2rem]"
          >
            <span className="text-[1.6rem] text-[var(--Neutral-200)]">
              {item.time}
            </span>

            <div className="flex items-center gap-[1.2rem]">
              <img src={item.icon} alt="" className="h-[3.2rem] w-[3.2rem]" />

              <span className="text-[1.8rem] font-semibold">{item.temp}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HourlyForecast;
