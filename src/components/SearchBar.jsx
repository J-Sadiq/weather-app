export default function SearchBar() {
  return (
    <div className="mx-auto mt-[3.2rem] flex max-w-[58rem] gap-[1.6rem]">
      <input
        type="text"
        placeholder="Search for a city..."
        className="min-w-0 flex-1 rounded-[1.2rem] border border-[var(--Neutral-600)] bg-[var(--Neutral-800)] px-[2rem] py-[1.6rem] outline-none placeholder:text-[var(--Neutral-300)] focus:border-[var(--Neutral-0)]"
      />

      <button className="rounded-[1.2rem] bg-[var(--Blue-500)] px-[2.4rem] py-[1.6rem] font-bold transition hover:bg-[var(--Blue-700)]">
        Search
      </button>
    </div>
  );
}
