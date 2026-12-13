export function convertTemperature(value, unit) {
  if (unit === "fahrenheit") {
    return Math.round((value * 9) / 5 + 32);
  }

  return Math.round(value);
}

export function convertWind(value, unit) {
  if (unit === "mph") {
    return Math.round(value * 0.621371);
  }

  return Math.round(value);
}

export function convertPrecipitation(value, unit) {
  if (unit === "inch") {
    return (value / 25.4).toFixed(2);
  }

  return value;
}

export function getTemperatureSymbol(unit) {
  return unit === "fahrenheit" ? "°F" : "°C";
}

export function getWindSymbol(unit) {
  return unit === "mph" ? "mph" : "km/h";
}

export function getPrecipitationSymbol(unit) {
  return unit === "inch" ? "in" : "mm";
}
