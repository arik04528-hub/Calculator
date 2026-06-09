import { useState, useMemo } from 'react';

export function BMICalculator() {
  const [isMetric, setIsMetric] = useState(true);
  const [height, setHeight] = useState('175'); // cm or in
  const [weight, setWeight] = useState('70'); // kg or lbs

  const result = useMemo(() => {
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w) return null;

    let bmi = 0;
    if (isMetric) {
      // metric: w / (h/100)^2
      bmi = w / Math.pow(h / 100, 2);
    } else {
      // imperial: 703 * w / h^2
      bmi = 703 * w / Math.pow(h, 2);
    }

    let category = '';
    let colorClass = '';
    let percentage = 0; // mapping 15-35 to 0-100% roughly for the bar

    if (bmi < 18.5) {
      category = 'Underweight';
      colorClass = 'text-blue-400';
    } else if (bmi < 25) {
      category = 'Normal';
      colorClass = 'text-green-400';
    } else if (bmi < 30) {
      category = 'Overweight';
      colorClass = 'text-yellow-400';
    } else {
      category = 'Obese';
      colorClass = 'text-red-500';
    }
    
    percentage = Math.max(0, Math.min(100, ((bmi - 15) / 20) * 100));

    return {
      bmi: bmi.toFixed(1),
      category,
      colorClass,
      percentage
    };
  }, [height, weight, isMetric]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/10">
          <button 
            onClick={() => setIsMetric(true)} 
            className={`px-3 py-1 text-sm rounded-md transition-colors ${isMetric ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
          >
            Metric (cm/kg)
          </button>
          <button 
            onClick={() => setIsMetric(false)} 
            className={`px-3 py-1 text-sm rounded-md transition-colors ${!isMetric ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
          >
            Imperial (in/lbs)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-muted-foreground">Height ({isMetric ? 'cm' : 'inches'})</label>
          <input 
            type="number" 
            value={height} 
            onChange={e => setHeight(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-3 text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-muted-foreground">Weight ({isMetric ? 'kg' : 'lbs'})</label>
          <input 
            type="number" 
            value={weight} 
            onChange={e => setWeight(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-3 text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none"
          />
        </div>
      </div>

      {result && (
        <div className="mt-2 flex flex-col items-center p-6 bg-white/5 rounded-xl border border-white/10 relative">
          <div className="text-sm text-muted-foreground mb-2">Your BMI is</div>
          <div className="text-5xl font-mono font-bold mb-2">
            {result.bmi}
          </div>
          <div className={`text-lg font-medium tracking-wide uppercase ${result.colorClass} mb-6 glow-current`}>
            {result.category}
          </div>

          {/* BMI Scale Bar */}
          <div className="w-full h-3 rounded-full bg-black flex overflow-hidden relative">
            <div className="h-full w-1/4 bg-blue-500/50"></div>
            <div className="h-full w-[32.5%] bg-green-500/50"></div>
            <div className="h-full w-[25%] bg-yellow-500/50"></div>
            <div className="h-full flex-1 bg-red-500/50"></div>
            
            {/* Marker */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-black shadow-md transition-all duration-500 ease-out"
              style={{ left: `calc(${result.percentage}% - 8px)` }}
            ></div>
          </div>
          <div className="w-full flex justify-between text-[10px] text-muted-foreground mt-2 font-mono">
            <span>15</span>
            <span>18.5</span>
            <span>25</span>
            <span>30</span>
            <span>35+</span>
          </div>
        </div>
      )}
    </div>
  );
}
