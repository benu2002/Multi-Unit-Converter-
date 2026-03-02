import { useState, useEffect } from 'react';
import { CONVERSION_DATA, UnitType, convertValue } from '../utils/conversions';
import { ArrowRightLeft, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ConverterProps {
  type: UnitType;
}

export default function Converter({ type }: ConverterProps) {
  const data = CONVERSION_DATA[type];
  const [amount, setAmount] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState(data.units[0].id);
  const [toUnit, setToUnit] = useState(data.units[1]?.id || data.units[0].id);
  const [result, setResult] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Reset units when type changes if current units aren't valid for new type
    // But since we remount component on type change usually, this might be handled by initial state.
    // However, if we just swap props, we need this.
    const validUnits = data.units.map(u => u.id);
    if (!validUnits.includes(fromUnit)) setFromUnit(data.units[0].id);
    if (!validUnits.includes(toUnit)) setToUnit(data.units[1]?.id || data.units[0].id);
  }, [type, data]);

  useEffect(() => {
    const val = parseFloat(amount);
    if (!isNaN(val)) {
      setResult(convertValue(val, fromUnit, toUnit, type));
    } else {
      setResult(null);
    }
  }, [amount, fromUnit, toUnit, type]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleCopy = () => {
    if (result !== null) {
      navigator.clipboard.writeText(formatResult(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatResult = (val: number) => {
    // Avoid scientific notation for reasonable numbers, but use it for very small/large
    if (val === 0) return '0';
    if (Math.abs(val) < 0.000001 || Math.abs(val) > 1000000000) {
      return val.toExponential(4);
    }
    // Limit decimal places but keep precision
    return parseFloat(val.toPrecision(6)).toString();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 dark:border-gray-700/50 p-6 md:p-8"
    >
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-2">
        {data.label} Converter
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
        {/* From Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">From</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-lg font-semibold text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            placeholder="0"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
          >
            {data.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label} ({u.id})
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center md:pt-6">
          <button
            onClick={handleSwap}
            className="p-3 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
            title="Swap units"
          >
            <ArrowRightLeft size={20} />
          </button>
        </div>

        {/* To Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">To</label>
          <div className="w-full bg-indigo-50/50 dark:bg-gray-800/50 border border-indigo-100 dark:border-gray-700 rounded-xl px-4 py-3 text-lg font-bold text-indigo-900 dark:text-indigo-100 min-h-[54px] flex items-center overflow-x-auto">
            {result !== null ? formatResult(result) : '...'}
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer"
          >
            {data.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label} ({u.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result Actions */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={handleCopy}
          disabled={result === null}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium hover:opacity-90 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? 'Copied!' : 'Copy Result'}
        </button>
      </div>
    </motion.div>
  );
}
