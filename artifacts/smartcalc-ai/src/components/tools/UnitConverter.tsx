import { useState, useMemo } from 'react';

const CATEGORIES = {
  Length: {
    mm: 1, cm: 10, m: 1000, km: 1000000, inch: 25.4, foot: 304.8, yard: 914.4, mile: 1609344
  },
  Weight: {
    mg: 1, g: 1000, kg: 1000000, ton: 1000000000, oz: 28349.5, lb: 453592
  },
  Temperature: {
    Celsius: 'C', Fahrenheit: 'F', Kelvin: 'K'
  }
};

export function UnitConverter() {
  const [category, setCategory] = useState<keyof typeof CATEGORIES>('Length');
  const [fromUnit, setFromUnit] = useState(Object.keys(CATEGORIES['Length'])[1]); // cm
  const [toUnit, setToUnit] = useState(Object.keys(CATEGORIES['Length'])[4]); // inch
  const [amount, setAmount] = useState('1');

  // Handle category change
  const handleCategoryChange = (c: keyof typeof CATEGORIES) => {
    setCategory(c);
    const units = Object.keys(CATEGORIES[c]);
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
  };

  const converted = useMemo(() => {
    const val = parseFloat(amount);
    if (isNaN(val)) return '';

    if (category === 'Temperature') {
      let inC = val;
      // to C
      if (fromUnit === 'Fahrenheit') inC = (val - 32) * 5/9;
      else if (fromUnit === 'Kelvin') inC = val - 273.15;
      
      // from C
      if (toUnit === 'Celsius') return inC.toFixed(2);
      if (toUnit === 'Fahrenheit') return ((inC * 9/5) + 32).toFixed(2);
      if (toUnit === 'Kelvin') return (inC + 273.15).toFixed(2);
    } else {
      // standard linear conversion using base unit
      const dict = CATEGORIES[category] as Record<string, number>;
      const baseVal = val * dict[fromUnit];
      const res = baseVal / dict[toUnit];
      
      // smart formatting
      if (res > 1000000 || res < 0.0001) return res.toExponential(4);
      return parseFloat(res.toPrecision(6)).toString(); // remove trailing zeros
    }
    return '';
  }, [amount, fromUnit, toUnit, category]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex bg-black/40 p-1 rounded-lg border border-white/10">
        {Object.keys(CATEGORIES).map(c => (
          <button
            key={c}
            onClick={() => handleCategoryChange(c as keyof typeof CATEGORIES)}
            className={`flex-1 py-2 text-sm rounded-md transition-colors ${category === c ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex bg-white/5 border border-white/10 rounded-xl overflow-hidden focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            className="flex-1 bg-transparent p-4 text-xl font-mono text-foreground outline-none w-1/2"
            placeholder="0"
          />
          <div className="w-1/2 border-l border-white/10 bg-black/20">
            <select
              value={fromUnit}
              onChange={e => setFromUnit(e.target.value)}
              className="w-full h-full bg-transparent p-4 text-foreground outline-none"
            >
              {Object.keys(CATEGORIES[category]).map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <div className="flex justify-center -my-2 relative z-10">
          <button 
            onClick={() => {
              const temp = fromUnit;
              setFromUnit(toUnit);
              setToUnit(temp);
            }}
            className="w-8 h-8 bg-black border border-white/10 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
          >
            ↓
          </button>
        </div>

        <div className="flex bg-primary/5 border border-primary/20 rounded-xl overflow-hidden">
          <div className="flex-1 p-4 text-xl font-mono text-primary flex items-center overflow-hidden w-1/2 bg-black/20">
            <span className="truncate block w-full">{converted}</span>
          </div>
          <div className="w-1/2 border-l border-primary/20 bg-primary/10">
            <select
              value={toUnit}
              onChange={e => setToUnit(e.target.value)}
              className="w-full h-full bg-transparent p-4 text-primary outline-none"
            >
              {Object.keys(CATEGORIES[category]).map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
