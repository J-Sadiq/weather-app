import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import WeatherDetails from "./components/WeatherDeatils";
import DailyForecast from "./components/DailyForecast";
import HourlyForecast from "./components/HourlyForecast";

function App() {
  return (
    <main className="min-h-screen px-[2.4rem] py-[3.2rem]">
      <div className="container">
        <Navbar />

        <section className="mt-[7.2rem]">
          <h1 className="section-title">How’s the sky looking today?</h1>

          <div className="search-box">
            <input type="text" placeholder="Search for a city..." />

            <button>Search</button>
          </div>
        </section>

        <section className="mt-[4.8rem] grid grid-cols-1 items-start gap-[2.4rem] lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col gap-[2.4rem]">
            <WeatherCard />
            <WeatherDetails />
            <DailyForecast />
          </div>

          <div className="min-w-0">
            <HourlyForecast />
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
