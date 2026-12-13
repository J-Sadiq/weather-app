import { useState, useEffect, useRef } from "react";
import { getCitySuggestions } from "../services/weatherApi";

function SearchBar({ onSearch, loading }) {
  const [searchInput, setSearchInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  const searchBoxRef = useRef(null);
  const suggestionsRequestRef = useRef(0);

  // Fetch city suggestions with debounce
  useEffect(() => {
    const value = searchInput.trim();
    const requestId = ++suggestionsRequestRef.current;

    if (value.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      setActiveSuggestion(-1);
      setSuggestionsLoading(false);
      return;
    }

    setSuggestions([]);
    setShowSuggestions(true);
    setActiveSuggestion(-1);
    setSuggestionsLoading(true);

    const timer = setTimeout(async () => {
      try {
        const results = await getCitySuggestions(value);

        if (requestId !== suggestionsRequestRef.current) return;

        setSuggestions(results);
      } catch {
        if (requestId !== suggestionsRequestRef.current) return;

        setSuggestions([]);
      } finally {
        if (requestId === suggestionsRequestRef.current) {
          setSuggestionsLoading(false);
        }
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Keep the active suggestion visible during keyboard navigation
  useEffect(() => {
    if (activeSuggestion < 0) return;

    const activeElement = document.getElementById(
      `city-suggestion-${activeSuggestion}`,
    );

    activeElement?.scrollIntoView({
      block: "nearest",
      behavior: "smooth",
    });
  }, [activeSuggestion]);

  // Submit the typed city name
  function handleSearch(event) {
    event?.preventDefault();

    const value = searchInput.trim();

    if (!value) return;

    closeSuggestions();
    setSearchInput("");

    onSearch(value);
  }

  // Select a city from the suggestion list
  function handleSelectCity(selectedCity) {
    closeSuggestions();
    setSearchInput("");

    onSearch(selectedCity.name, selectedCity);
  }

  // Close the suggestion list
  function closeSuggestions() {
    setShowSuggestions(false);
    setSuggestions([]);
    setActiveSuggestion(-1);
  }

  // Navigate suggestions with keyboard
  function handleKeyDown(event) {
    if (event.key === "Escape") {
      closeSuggestions();
      return;
    }

    if (!showSuggestions || suggestions.length === 0) {
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      setActiveSuggestion((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      setActiveSuggestion((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1,
      );
    }

    if (event.key === "Enter" && activeSuggestion >= 0) {
      event.preventDefault();

      handleSelectCity(suggestions[activeSuggestion]);
    }
  }

  // Close suggestions when clicking outside the search bar
  // useEffect(() => {
  //   function handleOutsideClick(event) {
  //     if (
  //       searchBoxRef.current &&
  //       !searchBoxRef.current.contains(event.target)
  //     ) {
  //       closeSuggestions();
  //     }
  //   }

  //   document.addEventListener("mousedown", handleOutsideClick);

  //   return () => {
  //     document.removeEventListener("mousedown", handleOutsideClick);
  //   };
  // }, []);

  return (
    <form
      className="search-box relative flex items-start gap-[1.6rem]"
      onSubmit={handleSearch}
    >
      <div className="relative w-full" ref={searchBoxRef}>
        <div className="flex  items-center gap-[1.2rem] rounded-[1.2rem] border border-[var(--Neutral-600)] bg-[var(--Neutral-800)] px-[1.8rem] transition-colors focus-within:border-[var(--Neutral-300)]">
          <img
            src="/images/icon-search.svg"
            alt=""
            className="w-[2rem] opacity-70 cursor-pointer"
            onClick={() => handleSearch()}
          />

          <input
            type="text"
            placeholder="Search for a city..."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (searchInput.trim().length >= 2) {
                setShowSuggestions(true);
              }
            }}
          />
        </div>

        {showSuggestions && suggestions.length > 0 && (
          <ul className="absolute flex flex-col bg-[var(--Neutral-800)] gap-[1rem] left-0 top-full z-50 mt-[0.8rem]  w-full rounded-[1.2rem] p-[0.6rem]">
            {suggestions.map((suggestion, index) => (
              <li key={suggestion.id}>
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSelectCity(suggestion)}
                  className={`search-item flex w-full items-center justify-between rounded-[0.8rem] text-left transition-all ${
                    activeSuggestion === index ? "active" : ""
                  }`}
                >
                  <p className="text-[1.4rem] font-semibold text-[var(--Neutral-300)]">
                    {suggestion.name}
                  </p>

                  <p className="mt-[0.3rem] text-[1.2rem] text-[var(--Neutral-300)]">
                    {suggestion.admin1
                      ? `${suggestion.admin1}, ${suggestion.country}`
                      : suggestion.country}
                  </p>

                  <span>
                    <img
                      src="/images/icon-dropdown.svg"
                      alt=""
                      className="item-icon"
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {showSuggestions && suggestionsLoading && (
          <div className="absolute left-0 top-full z-50 mt-[0.8rem] w-full rounded-[1.2rem] border border-[var(--Neutral-600)] bg-[var(--Neutral-800)] px-[1.8rem] py-[1.6rem] text-[1.4rem] text-[var(--Neutral-300)] shadow-xl">
            Searching cities...
          </div>
        )}

        {showSuggestions &&
          !suggestionsLoading &&
          searchInput.trim().length >= 2 &&
          suggestions.length === 0 && (
            <div className="absolute left-0 top-full z-50 mt-[0.8rem] w-full rounded-[1.2rem] border border-[var(--Neutral-600)] bg-[var(--Neutral-800)] px-[1.8rem] py-[1.6rem] text-[1.4rem] text-[var(--Neutral-300)] shadow-xl">
              No matching cities found
            </div>
          )}
      </div>
      <button type="submit" className="btn-submit">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
