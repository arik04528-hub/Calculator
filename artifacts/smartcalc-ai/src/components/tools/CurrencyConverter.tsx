import { useState, useMemo } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface CurrencyConverterProps {
  rates: Record<string, number>;
  onUpdateRate: (currency: string, rate: number) => void;
  onResetRates: () => void;
}

export function CurrencyConverter({ rates, onUpdateRate, onResetRates }: CurrencyConverterProps) {
  const currencies = Object.keys(rates);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');
  const [amount, setAmount] = useState('1');
  const [editMode, setEditMode] = useState(false);

  const converted = useMemo(() => {
    const val = parseFloat(amount);
    if (isNaN(val)) return '0.00';
    
    // Convert to USD first (base), then to target
    const inUSD = val / rates[from];
    const result = inUSD * rates[to];
    return result.toFixed(2);
  }, [amount, from, to, rates]);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  if (editMode) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h3 className="text-primary font-medium">Edit Exchange Rates (Base: USD)</h3>
          <button onClick={() => setEditMode(false)} className="text-xs text-muted-foreground hover:text-foreground">Done</button>
        </div>
        <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {currencies.map(c => (
            <div key={c} className="flex flex-col gap-1">
              <label className="text-xs text-muted-foreground">{c}</label>
              <input
                type="number"
                value={rates[c]}
                onChange={e => onUpdateRate(c, parseFloat(e.target.value) || 0)}
                className="bg-black/40 border border-white/10 rounded p-2 text-sm text-foreground focus:border-primary/50 outline-none"
                disabled={c === 'USD'}
              />
            </div>
          ))}
        </div>
        <button onClick={onResetRates} className="text-xs text-destructive hover:underline mt-2 self-start">
          Reset to default rates
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-medium text-muted-foreground">Live Converter</h3>
        <button onClick={() => setEditMode(true)} className="text-xs text-primary hover:underline">Edit Rates</button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 flex flex-col gap-2">
          <select 
            value={from} 
            onChange={e => setFrom(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-2 text-foreground outline-none focus:border-primary/50"
          >
            {currencies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input 
            type="number" 
            value={amount} 
            onChange={e => setAmount(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-3 text-xl font-mono text-foreground outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50"
          />
        </div>

        <motion.button 
          whileTap={{ scale: 0.8, rotate: 180 }}
          onClick={handleSwap}
          className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20 hover:bg-primary/20"
        >
          <ArrowRightLeft size={18} />
        </motion.button>

        <div className="flex-1 flex flex-col gap-2">
          <select 
            value={to} 
            onChange={e => setTo(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-2 text-foreground outline-none focus:border-primary/50"
          >
            {currencies.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-xl font-mono text-primary flex items-center overflow-hidden">
            <span className="truncate">{converted}</span>
          </div>
        </div>
      </div>

      <div className="text-center text-sm text-muted-foreground bg-white/5 rounded-lg py-2">
        1 {from} = {(rates[to] / rates[from]).toFixed(4)} {to}
      </div>
    </div>
  );
}
