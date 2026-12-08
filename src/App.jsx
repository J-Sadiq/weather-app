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
          <SearchBar />
          <div className="mt-[4.8rem]">
            <WeatherCard />
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
