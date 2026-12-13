import { useState } from "react";
import Units from "./Units";

function Navbar({ units, onChange }) {
  const [showUnits, setShowUnits] = useState(false);

  function handleApply(newUnits) {
    onChange(newUnits);
    setShowUnits(false);
  }

  function handleCancel() {
    setShowUnits(false);
  }

  return (
    <nav className="flex items-center justify-between">
      <div className="flex items-center gap-[1.2rem]">
        <img
          src="/images/logo.svg"
          alt="Weather Now"
          className="h-[4rem] w-[4rem]"
        />

        <span className="logo-text text-[2rem] font-bold">Weather Now</span>
      </div>

      <div className="relative">
        <button
          onClick={() => setShowUnits((prev) => !prev)}
          className="flex items-center gap-[1.2rem] rounded-[1.2rem] bg-[var(--Neutral-800)] px-[1.6rem] py-[1.2rem] transition hover:bg-[var(--Neutral-700)]"
        >
          <img
            src="/images/icon-units.svg"
            alt=""
            className="h-[1.6rem] w-[1.6rem]"
          />

          <span>Units</span>

          <img
            src="/images/icon-dropdown.svg"
            alt=""
            className="h-[1.2rem] w-[1.2rem]"
          />
        </button>

        {showUnits && (
          <Units units={units} onApply={handleApply} onCancel={handleCancel} />
        )}
      </div>
    </nav>
  );
}

export default Navbar;
