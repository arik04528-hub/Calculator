import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { parseNLExpression } from '@/lib/nlParser';
import { HistoryItem } from '@/hooks/useHistory';
import { Search, Loader2 } from 'lucide-react';

interface NLCalculatorProps {
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'timestamp' | 'isFavorite'>) => void;
  onSetExplanation: (exp: string | null) => void;
}

export function NLCalculator({ onSaveHistory, onSetExplanation }: NLCalculatorProps) {
  const [input, setInput] = useState('');
  const [isComputing, setIsComputing] = useState(false);

  const handleCompute = () => {
    if (!input.trim()) return;

    setIsComputing(true);
    onSetExplanation(null);

    // Fake delay for premium feel
    setTimeout(() => {
      const res = parseNLExpression(input);
      if (res) {
        onSaveHistory({
          expression: res.originalText,
          result: res.result.toString(),
          type: 'nl'
        });
        onSetExplanation(`Parsed Pattern:\n${res.explanation}`);
      } else {
        onSetExplanation("I couldn't quite understand that expression. Try formatting it like '25% of 800' or '1500 + 18% tax'.");
      }
      setIsComputing(false);
      setInput('');
    }, 400);
  };

  return (
    <div className="w-full glass-panel rounded-xl p-4 mb-4 flex flex-col gap-3 border-primary/20">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-primary flex items-center gap-2">
          <Search size={16} /> Natural Language Query
        </label>
      </div>
      
      <div className="relative w-full">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCompute()}
          placeholder="e.g. 25% of 800, or 1500 + 18% tax"
          className="w-full bg-black/40 border border-white/10 rounded-lg py-3 px-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium"
        />
        <AnimatePresence>
          {isComputing && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-3 top-3 text-primary"
            >
              <Loader2 className="animate-spin" size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <p className="text-xs text-muted-foreground ml-1">
        Try: "10% of 500", "200 + 15% VAT", "500 - 10% discount", or simple math.
      </p>
    </div>
  );
}
