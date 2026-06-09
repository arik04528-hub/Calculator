import { motion, AnimatePresence } from 'framer-motion';
import { Info, ChevronRight } from 'lucide-react';

interface AIExplanationProps {
  explanation: string | null;
}

export function AIExplanation({ explanation }: AIExplanationProps) {
  return (
    <AnimatePresence>
      {explanation && (
        <motion.div
          initial={{ opacity: 0, height: 0, y: -10 }}
          animate={{ opacity: 1, height: 'auto', y: 0 }}
          exit={{ opacity: 0, height: 0, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="overflow-hidden w-full mt-4"
        >
          <div className="glass-panel border-l-4 border-l-primary rounded-r-xl rounded-l-sm p-4 relative">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 text-primary glow-primary bg-primary/10 p-1 rounded-full">
                <Info size={16} />
              </div>
              <div className="flex flex-col gap-1 w-full">
                <h4 className="text-sm font-semibold text-foreground">How this was calculated</h4>
                <div className="text-sm text-muted-foreground whitespace-pre-wrap font-mono mt-1 leading-relaxed bg-black/20 p-3 rounded-md border border-white/5">
                  {explanation}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
