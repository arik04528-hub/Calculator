import { useState, useMemo } from 'react';

export function EMICalculator() {
  const [principal, setPrincipal] = useState('100000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('24');
  const [isYears, setIsYears] = useState(false);

  const result = useMemo(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 12 / 100; // monthly interest rate
    const n = parseFloat(tenure) * (isYears ? 12 : 1); // total months

    if (!p || !r || !n) return null;

    const emi = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    return {
      emi: emi.toFixed(2),
      totalPayment: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2)
    };
  }, [principal, rate, tenure, isYears]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-muted-foreground">Loan Amount</label>
          <input 
            type="number" 
            value={principal} 
            onChange={e => setPrincipal(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-3 text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none"
          />
        </div>
        
        <div className="flex flex-col gap-2">
          <label className="text-sm text-muted-foreground">Interest Rate (% p.a.)</label>
          <input 
            type="number" 
            value={rate} 
            onChange={e => setRate(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-3 text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between">
          <label className="text-sm text-muted-foreground">Loan Tenure</label>
          <div className="flex items-center gap-2 text-xs">
            <button 
              onClick={() => setIsYears(false)} 
              className={`px-2 py-1 rounded ${!isYears ? 'bg-primary text-primary-foreground' : 'bg-white/10 text-muted-foreground'}`}
            >
              Months
            </button>
            <button 
              onClick={() => setIsYears(true)} 
              className={`px-2 py-1 rounded ${isYears ? 'bg-primary text-primary-foreground' : 'bg-white/10 text-muted-foreground'}`}
            >
              Years
            </button>
          </div>
        </div>
        <input 
          type="number" 
          value={tenure} 
          onChange={e => setTenure(e.target.value)}
          className="bg-black/40 border border-white/10 rounded-lg p-3 text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none"
        />
      </div>

      {result && (
        <div className="mt-4 p-5 rounded-xl border border-primary/30 bg-primary/5 flex flex-col gap-4 relative overflow-hidden glow-primary">
          <div className="absolute inset-0 scanline opacity-20"></div>
          
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-sm text-muted-foreground mb-1">Monthly EMI</span>
            <span className="text-3xl font-mono text-primary font-bold">{result.emi}</span>
          </div>
          
          <div className="relative z-10 grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Total Interest</span>
              <span className="font-mono text-accent">{result.totalInterest}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">Total Payment</span>
              <span className="font-mono text-foreground">{result.totalPayment}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
