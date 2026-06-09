import { useState } from 'react';
import { CurrencyConverter } from './CurrencyConverter';
import { EMICalculator } from './EMICalculator';
import { BMICalculator } from './BMICalculator';
import { AgeCalculator } from './AgeCalculator';
import { UnitConverter } from './UnitConverter';
import { useCurrencyRates } from '@/hooks/useCurrencyRates';
import { Coins, PiggyBank, Activity, CalendarDays, ArrowLeftRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const TOOLS = [
  { id: 'currency', name: 'Currency', icon: Coins, component: CurrencyConverter },
  { id: 'emi', name: 'EMI Loan', icon: PiggyBank, component: EMICalculator },
  { id: 'unit', name: 'Units', icon: ArrowLeftRight, component: UnitConverter },
  { id: 'bmi', name: 'BMI', icon: Activity, component: BMICalculator },
  { id: 'age', name: 'Age', icon: CalendarDays, component: AgeCalculator },
];

export function ToolsPanel() {
  const [activeTool, setActiveTool] = useState(TOOLS[0].id);
  const { rates, updateRate, resetRates } = useCurrencyRates();

  const ActiveComponent = TOOLS.find(t => t.id === activeTool)?.component || CurrencyConverter;

  return (
    <div className="w-full h-full flex flex-col glass-panel rounded-xl overflow-hidden">
      <div className="p-4 border-b border-white/5 bg-black/20 overflow-x-auto hide-scrollbar">
        <div className="flex gap-2 min-w-max">
          {TOOLS.map(tool => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                activeTool === tool.id 
                  ? "bg-primary/20 text-primary border border-primary/30 glow-primary" 
                  : "bg-white/5 text-muted-foreground border border-white/5 hover:bg-white/10 hover:text-foreground"
              )}
            >
              <tool.icon size={16} />
              <span>{tool.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-grow p-6 overflow-y-auto custom-scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTool === 'currency' ? (
              <CurrencyConverter rates={rates} onUpdateRate={updateRate} onResetRates={resetRates} />
            ) : (
              <ActiveComponent />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
