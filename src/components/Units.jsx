import { useState } from "react";

function Units({ units, onApply, onCancel }) {
  const [draftUnits, setDraftUnits] = useState({ ...units });

  function handleChange(name, value) {
    setDraftUnits((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const unitOptions = [
    {
      title: "Temperature",
      name: "temperature",
      options: [
        { label: "Celsius (°C)", value: "celsius" },
        { label: "Fahrenheit (°F)", value: "fahrenheit" },
      ],
    },
    {
      title: "Wind Speed",
      name: "wind",
      options: [
        { label: "Kilometers per hour (km/h)", value: "kmh" },
        { label: "Miles per hour (mph)", value: "mph" },
      ],
    },
    {
      title: "Precipitation",
      name: "precipitation",
      options: [
        { label: "Millimeters (mm)", value: "mm" },
        { label: "Inches (in)", value: "inch" },
      ],
    },
  ];

  return (
    <div className="absolute right-0 top-full z-50 mt-[1rem] flex w-[28rem] flex-col gap-[1.6rem] rounded-[1.2rem] border border-[var(--Neutral-700)] bg-[var(--Neutral-800)] p-[1.6rem] shadow-xl">
      <h2 className="text-[1.8rem] font-bold">Units</h2>

      {unitOptions.map((section, index) => (
        <div key={section.name}>
          <h3 className="mb-[0.8rem] text-[1.2rem] text-[var(--Neutral-300)]">
            {section.title}
          </h3>

          <div className="flex flex-col gap-[0.8rem]">
            {section.options.map((item) => (
              <button
                key={item.value}
                onClick={() => handleChange(section.name, item.value)}
                className={`flex items-center justify-between rounded-[0.8rem] px-[1.2rem] py-[0.8rem] text-[1.4rem] transition ${
                  draftUnits[section.name] === item.value
                    ? "bg-[var(--Neutral-700)] text-white"
                    : "text-[var(--Neutral-200)] hover:bg-[var(--Neutral-700)]"
                }`}
              >
                {item.label}

                {draftUnits[section.name] === item.value && <span>✓</span>}
              </button>
            ))}
          </div>

          {index !== unitOptions.length - 1 && (
            <hr className="mt-[1.2rem] border-[var(--Neutral-600)]" />
          )}
        </div>
      ))}

      <div className="flex items-center justify-end gap-[1rem]">
        <button
          onClick={onCancel}
          className="rounded-[0.8rem] px-[1.2rem] py-[0.8rem] text-[1.4rem] text-[var(--Neutral-200)] transition hover:bg-[var(--Neutral-700)]"
        >
          Cancel
        </button>

        <button
          onClick={() => onApply(draftUnits)}
          className="rounded-[0.8rem] bg-[var(--Blue-500)] px-[1.6rem] py-[0.8rem] text-[1.4rem] font-semibold text-white transition hover:bg-[var(--Blue-700)]"
        >
          Apply
        </button>
      </div>
    </div>
  );
}

export default Units;
