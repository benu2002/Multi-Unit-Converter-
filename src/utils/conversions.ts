export type UnitType = 'data' | 'energy' | 'length' | 'pressure' | 'speed' | 'temperature' | 'time' | 'volume' | 'weight' | 'area' | 'angle' | 'currency';

export interface Unit {
  id: string;
  label: string;
  factor: number; // Factor to convert TO base unit. For temp, we need a function.
  offset?: number; // For temperature
}

// For temperature, we might need a more complex structure or specific handling, 
// but for most, a simple factor works. 
// Base units:
// Data: Byte
// Energy: Joule
// Length: Meter
// Pressure: Pascal
// Speed: Meter per second
// Temperature: Celsius (Special handling)
// Time: Second
// Volume: Liter
// Weight: Gram
// Area: Square Meter
// Angle: Degree
// Currency: USD (Static rates)

export const CONVERSION_DATA: Record<UnitType, { label: string; units: Unit[] }> = {
  currency: {
    label: 'Currency (Approx)',
    units: [
      { id: 'USD', label: 'US Dollar', factor: 1 },
      { id: 'EUR', label: 'Euro', factor: 1.09 },
      { id: 'GBP', label: 'British Pound', factor: 1.27 },
      { id: 'JPY', label: 'Japanese Yen', factor: 0.0067 },
      { id: 'INR', label: 'Indian Rupee', factor: 0.012 },
      { id: 'CAD', label: 'Canadian Dollar', factor: 0.74 },
      { id: 'AUD', label: 'Australian Dollar', factor: 0.65 },
      { id: 'CNY', label: 'Chinese Yuan', factor: 0.14 },
    ],
  },
  area: {
    label: 'Area',
    units: [
      { id: 'm2', label: 'Square Meter', factor: 1 },
      { id: 'km2', label: 'Square Kilometer', factor: 1000000 },
      { id: 'cm2', label: 'Square Centimeter', factor: 0.0001 },
      { id: 'mm2', label: 'Square Millimeter', factor: 0.000001 },
      { id: 'ha', label: 'Hectare', factor: 10000 },
      { id: 'ac', label: 'Acre', factor: 4046.86 },
      { id: 'sq_in', label: 'Square Inch', factor: 0.00064516 },
      { id: 'sq_ft', label: 'Square Foot', factor: 0.092903 },
      { id: 'sq_yd', label: 'Square Yard', factor: 0.836127 },
      { id: 'sq_mi', label: 'Square Mile', factor: 2589988.11 },
    ],
  },
  angle: {
    label: 'Angle',
    units: [
      { id: 'deg', label: 'Degree', factor: 1 },
      { id: 'rad', label: 'Radian', factor: 57.2958 },
      { id: 'grad', label: 'Gradian', factor: 0.9 },
      { id: 'arcmin', label: 'Arcminute', factor: 0.0166667 },
      { id: 'arcsec', label: 'Arcsecond', factor: 0.000277778 },
    ],
  },
  data: {
    label: 'Data Size',
    units: [
      { id: 'MB', label: 'Megabyte', factor: 1024 * 1024 },
      { id: 'GB', label: 'Gigabyte', factor: 1024 * 1024 * 1024 },
      { id: 'KB', label: 'Kilobyte', factor: 1024 },
      { id: 'B', label: 'Byte', factor: 1 },
      { id: 'TB', label: 'Terabyte', factor: 1024 * 1024 * 1024 * 1024 },
      { id: 'PB', label: 'Petabyte', factor: 1024 * 1024 * 1024 * 1024 * 1024 },
      { id: 'b', label: 'Bit', factor: 0.125 },
    ],
  },
  energy: {
    label: 'Energy',
    units: [
      { id: 'J', label: 'Joule', factor: 1 },
      { id: 'cal', label: 'Calorie', factor: 4.184 },
      { id: 'kJ', label: 'Kilojoule', factor: 1000 },
      { id: 'kcal', label: 'Kilocalorie', factor: 4184 },
      { id: 'Wh', label: 'Watt-hour', factor: 3600 },
      { id: 'kWh', label: 'Kilowatt-hour', factor: 3600000 },
      { id: 'BTU', label: 'British Thermal Unit', factor: 1055.06 },
      { id: 'eV', label: 'Electronvolt', factor: 1.60218e-19 },
    ],
  },
  length: {
    label: 'Length',
    units: [
      { id: 'm', label: 'Meter', factor: 1 },
      { id: 'km', label: 'Kilometer', factor: 1000 },
      { id: 'cm', label: 'Centimeter', factor: 0.01 },
      { id: 'mm', label: 'Millimeter', factor: 0.001 },
      { id: 'in', label: 'Inch', factor: 0.0254 },
      { id: 'ft', label: 'Foot', factor: 0.3048 },
      { id: 'yd', label: 'Yard', factor: 0.9144 },
      { id: 'mi', label: 'Mile', factor: 1609.34 },
      { id: 'nm', label: 'Nanometer', factor: 1e-9 },
      { id: 'um', label: 'Micrometer', factor: 1e-6 },
      { id: 'nmi', label: 'Nautical Mile', factor: 1852 },
    ],
  },
  pressure: {
    label: 'Pressure',
    units: [
      { id: 'Pa', label: 'Pascal', factor: 1 },
      { id: 'bar', label: 'Bar', factor: 100000 },
      { id: 'psi', label: 'PSI', factor: 6894.76 },
      { id: 'atm', label: 'Standard Atmosphere', factor: 101325 },
      { id: 'kPa', label: 'Kilopascal', factor: 1000 },
      { id: 'Torr', label: 'Torr', factor: 133.322 },
    ],
  },
  speed: {
    label: 'Speed',
    units: [
      { id: 'km/h', label: 'Kilometer per hour', factor: 0.277778 },
      { id: 'mph', label: 'Mile per hour', factor: 0.44704 },
      { id: 'm/s', label: 'Meter per second', factor: 1 },
      { id: 'kn', label: 'Knot', factor: 0.514444 },
      { id: 'ft/s', label: 'Foot per second', factor: 0.3048 },
      { id: 'mach', label: 'Mach (SI standard)', factor: 340.29 },
    ],
  },
  temperature: {
    label: 'Temperature',
    units: [
      { id: 'C', label: 'Celsius', factor: 1, offset: 0 },
      { id: 'F', label: 'Fahrenheit', factor: 1, offset: 0 },
      { id: 'K', label: 'Kelvin', factor: 1, offset: 0 },
    ],
  },
  time: {
    label: 'Time',
    units: [
      { id: 'min', label: 'Minute', factor: 60 },
      { id: 'h', label: 'Hour', factor: 3600 },
      { id: 's', label: 'Second', factor: 1 },
      { id: 'ms', label: 'Millisecond', factor: 0.001 },
      { id: 'd', label: 'Day', factor: 86400 },
      { id: 'wk', label: 'Week', factor: 604800 },
      { id: 'mo', label: 'Month (30 days)', factor: 2592000 },
      { id: 'y', label: 'Year (365 days)', factor: 31536000 },
      { id: 'ns', label: 'Nanosecond', factor: 1e-9 },
      { id: 'us', label: 'Microsecond', factor: 1e-6 },
    ],
  },
  volume: {
    label: 'Volume',
    units: [
      { id: 'l', label: 'Liter', factor: 1 },
      { id: 'ml', label: 'Milliliter', factor: 0.001 },
      { id: 'gal', label: 'Gallon (US)', factor: 3.78541 },
      { id: 'cup', label: 'Cup (US)', factor: 0.236588 },
      { id: 'fl_oz', label: 'Fluid Ounce (US)', factor: 0.0295735 },
      { id: 'tbsp', label: 'Tablespoon (US)', factor: 0.0147868 },
      { id: 'tsp', label: 'Teaspoon (US)', factor: 0.00492892 },
      { id: 'm3', label: 'Cubic Meter', factor: 1000 },
      { id: 'pt', label: 'Pint (US)', factor: 0.473176 },
      { id: 'qt', label: 'Quart (US)', factor: 0.946353 },
    ],
  },
  weight: {
    label: 'Weight / Mass',
    units: [
      { id: 'kg', label: 'Kilogram', factor: 1000 },
      { id: 'lb', label: 'Pound', factor: 453.592 },
      { id: 'g', label: 'Gram', factor: 1 },
      { id: 'oz', label: 'Ounce', factor: 28.3495 },
      { id: 'mg', label: 'Milligram', factor: 0.001 },
      { id: 't', label: 'Metric Ton', factor: 1000000 },
      { id: 'st', label: 'Stone', factor: 6350.29 },
    ],
  },
};

export function convertValue(value: number, fromId: string, toId: string, type: UnitType): number {
  if (type === 'temperature') {
    return convertTemperature(value, fromId, toId);
  }

  const category = CONVERSION_DATA[type];
  const fromUnit = category.units.find(u => u.id === fromId);
  const toUnit = category.units.find(u => u.id === toId);

  if (!fromUnit || !toUnit) return 0;

  // Convert to base unit then to target unit
  const baseValue = value * fromUnit.factor;
  return baseValue / toUnit.factor;
}

function convertTemperature(value: number, fromId: string, toId: string): number {
  let celsius = value;

  // Convert to Celsius first
  if (fromId === 'F') {
    celsius = (value - 32) * (5 / 9);
  } else if (fromId === 'K') {
    celsius = value - 273.15;
  }

  // Convert from Celsius to target
  if (toId === 'C') return celsius;
  if (toId === 'F') return (celsius * 9 / 5) + 32;
  if (toId === 'K') return celsius + 273.15;

  return celsius;
}
