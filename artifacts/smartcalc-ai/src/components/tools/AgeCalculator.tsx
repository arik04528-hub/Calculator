import { useState, useMemo } from 'react';

export function AgeCalculator() {
  const [dob, setDob] = useState('2000-01-01');
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split('T')[0]);

  const result = useMemo(() => {
    if (!dob || !targetDate) return null;

    const birthDate = new Date(dob);
    const target = new Date(targetDate);
    
    if (isNaN(birthDate.getTime()) || isNaN(target.getTime())) return null;
    if (target < birthDate) return { error: "Target date must be after birth date" };

    let years = target.getFullYear() - birthDate.getFullYear();
    let months = target.getMonth() - birthDate.getMonth();
    let days = target.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      // get days in previous month
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
      days += prevMonth;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((target.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24));
    
    // Next birthday
    const nextBirthday = new Date(target.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < target) {
      nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    }
    const daysToNextBd = Math.ceil((nextBirthday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
    
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const birthDayOfWeek = daysOfWeek[birthDate.getDay()];

    return { years, months, days, totalDays, daysToNextBd, birthDayOfWeek };
  }, [dob, targetDate]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-muted-foreground">Date of Birth</label>
          <input 
            type="date" 
            value={dob}
            onChange={e => setDob(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-3 text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-muted-foreground">Target Date</label>
          <input 
            type="date" 
            value={targetDate}
            onChange={e => setTargetDate(e.target.value)}
            className="bg-black/40 border border-white/10 rounded-lg p-3 text-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none"
          />
        </div>
      </div>

      {result && 'error' in result ? (
        <div className="text-destructive text-sm p-4 bg-destructive/10 rounded-lg border border-destructive/30">
          {result.error}
        </div>
      ) : result && (
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="col-span-2 p-5 bg-white/5 rounded-xl border border-white/10 flex flex-col items-center justify-center">
            <span className="text-sm text-muted-foreground mb-2">Age</span>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-mono text-primary font-bold">{result.years}</span>
              <span className="text-sm text-muted-foreground pb-1 mr-2">years</span>
              <span className="text-3xl font-mono text-foreground font-bold">{result.months}</span>
              <span className="text-sm text-muted-foreground pb-1 mr-2">months</span>
              <span className="text-2xl font-mono text-foreground font-bold">{result.days}</span>
              <span className="text-sm text-muted-foreground pb-1">days</span>
            </div>
          </div>
          
          <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex flex-col">
            <span className="text-xs text-muted-foreground mb-1">Total Days</span>
            <span className="text-xl font-mono text-foreground">{result.totalDays.toLocaleString()}</span>
          </div>
          
          <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex flex-col">
            <span className="text-xs text-muted-foreground mb-1">Born On</span>
            <span className="text-xl text-accent">{result.birthDayOfWeek}</span>
          </div>

          <div className="col-span-2 p-4 bg-secondary/10 rounded-xl border border-secondary/20 flex items-center justify-between">
            <span className="text-sm text-secondary-foreground">Next Birthday</span>
            <span className="font-mono text-lg text-secondary glow-secondary px-3 py-1 bg-secondary/20 rounded-lg">
              {result.daysToNextBd} days
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
