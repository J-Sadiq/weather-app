function WeatherSkeleton() {
  return (
    <main className="mt-[4rem] grid grid-cols-1 gap-[3rem] lg:grid-cols-[minmax(0,2fr)_minmax(30rem,1fr)]">
      {/* Left Section */}
      <section className="flex flex-col gap-[3rem]">
        {/* Main Weather Card */}
        <div className="h-[18rem] animate-pulse rounded-[1.6rem] bg-[var(--Neutral-800)]" />

        {/* Weather Details */}
        <div className="grid grid-cols-2 gap-[2rem] md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[11.5rem] animate-pulse rounded-[1.2rem] bg-[var(--Neutral-800)]"
            />
          ))}
        </div>

        {/* Daily Forecast */}
        <section>
          <h2 className="mb-[1.6rem] text-[1.8rem] font-semibold">
            Daily forecast
          </h2>

          <div className="grid grid-cols-3 gap-[1.5rem] sm:grid-cols-4 md:grid-cols-7">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="h-[15.8rem] animate-pulse rounded-[1.2rem] bg-[var(--Neutral-800)]"
              />
            ))}
          </div>
        </section>
      </section>

      {/* Right Section */}
      <section className="rounded-[1.6rem] bg-[var(--Neutral-800)] p-[2rem]">
        <div className="mb-[1.6rem] flex items-center justify-between">
          <h2 className="text-[1.8rem] font-semibold">Hourly forecast</h2>

          <div className="h-[3.6rem] w-[6.4rem] animate-pulse rounded-[0.8rem] bg-[var(--Neutral-700)]" />
        </div>

        <div className="flex flex-col gap-[1.4rem]">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-[5.8rem] animate-pulse rounded-[1rem] bg-[var(--Neutral-700)]"
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default WeatherSkeleton;
