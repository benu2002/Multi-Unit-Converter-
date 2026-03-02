import { 
  Database, 
  Zap, 
  Ruler, 
  Gauge, 
  GaugeCircle, 
  Thermometer, 
  Clock, 
  Beaker, 
  Weight,
  SquareDashed,
  RotateCw,
  Banknote
} from 'lucide-react';
import { useState } from 'react';
import { UnitType } from './utils/conversions';
import ThemeToggle from './components/ThemeToggle';
import Converter from './components/Converter';
import { motion } from 'motion/react';

const TOOLS: { id: UnitType; label: string; icon: any }[] = [
  { id: 'currency', label: 'Currency', icon: Banknote },
  { id: 'area', label: 'Area', icon: SquareDashed },
  { id: 'angle', label: 'Angle', icon: RotateCw },
  { id: 'data', label: 'Data Size', icon: Database },
  { id: 'energy', label: 'Energy', icon: Zap },
  { id: 'length', label: 'Length', icon: Ruler },
  { id: 'pressure', label: 'Pressure', icon: Gauge },
  { id: 'speed', label: 'Speed', icon: GaugeCircle },
  { id: 'temperature', label: 'Temperature', icon: Thermometer },
  { id: 'time', label: 'Time', icon: Clock },
  { id: 'volume', label: 'Volume', icon: Beaker },
  { id: 'weight', label: 'Weight', icon: Weight },
];

export default function App() {
  const [activeTool, setActiveTool] = useState<UnitType | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTool(null)}>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <ArrowRightLeftIcon className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
              Multi Unit Converter
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        {/* Tools Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`
                  flex flex-col items-center justify-center gap-2 p-3 rounded-2xl transition-all duration-200
                  ${isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 scale-105' 
                    : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white border border-gray-100 dark:border-gray-800'
                  }
                `}
              >
                <Icon size={20} />
                <span className="text-xs font-medium whitespace-nowrap">{tool.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-start min-h-[50vh]">
          {activeTool ? (
            <Converter key={activeTool} type={activeTool} />
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center text-center mt-10 md:mt-20 max-w-lg mx-auto p-6"
            >
              <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/30 rounded-3xl flex items-center justify-center mb-6 rotate-3">
                <ArrowRightLeftIcon className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Select a Tool to Start
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed">
                Choose from our collection of {TOOLS.length} precision converters above. 
                Instantly convert between thousands of units with real-time accuracy.
              </p>
            </motion.div>
          )}
          
          <div className="mt-auto pt-12 text-center pb-6">
            <p className="text-sm text-gray-400 dark:text-gray-600 font-medium">
              created by benubuilds
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function ArrowRightLeftIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m16 3 4 4-4 4"/>
      <path d="M20 7H4"/>
      <path d="m8 21-4-4 4-4"/>
      <path d="M4 17h16"/>
    </svg>
  );
}
