function WeatherCard() {
  return (
    <section className="flex items-center justify-between rounded-[2rem] bg-[var(--Blue-500)] p-[3.2rem]">
      <div>
        <h2 className="text-[2.4rem] font-bold">Berlin, Germany</h2>

        <p className="mt-[0.8rem] text-[1.6rem]">Tuesday, Dec 8, 2026</p>

        <p className="mt-[2.4rem] text-[7.2rem] font-bold">20°</p>

        <p className="text-[2rem]">Partly Cloudy</p>
      </div>

      <img
        src="/images/icon-partly-cloudy.webp"
        alt="Partly cloudy"
        className="w-[16rem]"
      />
    </section>
  );
}

export default WeatherCard;
