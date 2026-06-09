import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'digit' | 'operator' | 'equals' | 'special' | 'scientific';

interface CalcButtonProps {
  onClick: () => void;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  testId?: string;
  keyboardMap?: string;
}

export function CalcButton({ 
  onClick, 
  variant = 'digit', 
  children, 
  className,
  testId,
  keyboardMap
}: CalcButtonProps) {
  const baseClass = "relative flex flex-col items-center justify-center rounded-xl font-medium text-lg md:text-xl transition-colors overflow-hidden select-none outline-none focus-visible:ring-2 focus-visible:ring-ring";
  
  const variants = {
    digit: "glass-panel text-foreground hover:bg-white/10 active:bg-white/5",
    operator: "bg-primary/20 text-primary border border-primary/50 glow-primary hover:bg-primary/30",
    equals: "bg-gradient-to-br from-primary to-secondary text-primary-foreground border-none glow-secondary hover:brightness-110",
    special: "bg-muted text-muted-foreground border border-white/5 hover:bg-muted/80",
    scientific: "bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 text-sm md:text-base",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.93 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      onClick={onClick}
      className={cn(baseClass, variants[variant], className)}
      data-testid={testId}
    >
      <span className="relative z-10">{children}</span>
      {keyboardMap && (
        <span className="absolute bottom-1 right-2 text-[10px] opacity-40 font-mono">
          {keyboardMap}
        </span>
      )}
    </motion.button>
  );
}
