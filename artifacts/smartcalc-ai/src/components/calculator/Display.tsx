import { motion, AnimatePresence } from 'framer-motion';

interface DisplayProps {
  currentValue: string;
  previousValue: string | null;
  operation: string;
  error: boolean;
}

export function Display({ currentValue, previousValue, operation, error }: DisplayProps) {
  // Add commas to number but keep decimal part
  const formatForDisplay = (val: string) => {
    if (val === 'Error') return val;
    if (val.includes('e')) return val; // Scientific notation
    
    const parts = val.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  return (
    <div className="relative w-full h-32 md:h-40 glass-panel rounded-2xl p-4 md:p-6 flex flex-col items-end justify-end mb-6 overflow-hidden">
      <div className="scanline absolute inset-0 z-0"></div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 z-0 pointer-events-none mix-blend-overlay"></div>

      <div className="relative z-10 text-muted-foreground font-mono text-sm md:text-base h-6 min-h-[1.5rem] mb-1 truncate max-w-full w-full text-right tracking-widest">
        {previousValue && operation !== 'none' ? (
          `${formatForDisplay(previousValue)} ${operation}`
        ) : (
          ''
        )}
      </div>
      
      <div className="relative z-10 w-full overflow-hidden flex justify-end">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentValue}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`font-mono text-4xl md:text-6xl tracking-tight truncate max-w-full ${
              error ? 'text-destructive glow-destructive' : 'text-foreground'
            }`}
          >
            {formatForDisplay(currentValue)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
