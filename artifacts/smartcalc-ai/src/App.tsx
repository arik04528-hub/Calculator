import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator as CalculatorIcon, Wrench, Clock, TerminalSquare } from 'lucide-react';
import { Calculator } from '@/components/calculator/Calculator';
import { NLCalculator } from '@/components/nl/NLCalculator';
import { AIExplanation } from '@/components/explanation/AIExplanation';
import { HistoryPanel } from '@/components/history/HistoryPanel';
import { ToolsPanel } from '@/components/tools/ToolsPanel';
import { useHistory } from '@/hooks/useHistory';
import { useFavorites } from '@/hooks/useFavorites';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

type Tab = 'calculator' | 'tools' | 'history';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('calculator');
  const [explanation, setExplanation] = useState<string | null>(null);
  
  const { history, addHistory, clearHistory } = useHistory();
  const { favorites, addFavorite, removeFavorite, renameFavorite } = useFavorites();

  const handleToggleFavorite = (id: string) => {
    const itemInHistory = history.find(h => h.id === id);
    const isFav = favorites.some(f => f.id === id);
    
    if (isFav) {
      removeFavorite(id);
    } else if (itemInHistory) {
      addFavorite({ ...itemInHistory, isFavorite: true });
    }
    
    // We ideally want to keep sync between history array's isFavorite and the favorites array
    // but the requirements say "Favorites: Saved calculations (starred from history)". 
    // We'll manage it loosely.
  };

  const enhancedHistory = history.map(h => ({
    ...h,
    isFavorite: favorites.some(f => f.id === h.id)
  }));

  const handleRestore = (item: any) => {
    // In a full implementation, this would push the item's result into the calculator
    // For now we just switch to calc tab. 
    setActiveTab('calculator');
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground font-sans flex flex-col md:p-4 lg:p-6 overflow-hidden relative selection:bg-primary/30">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px]"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col h-full md:glass-panel md:rounded-3xl shadow-2xl overflow-hidden border-t border-l border-white/5 flex-grow">
        
        {/* Header */}
        <header className="flex items-center justify-between p-4 md:px-6 bg-black/40 border-b border-white/5 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
              <TerminalSquare size={18} className="text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
              SmartCalc <span className="text-primary">AI</span>
            </h1>
          </div>
          
          {/* Desktop Tabs */}
          <div className="hidden md:flex bg-black/50 p-1 rounded-xl border border-white/5">
            <button onClick={() => setActiveTab('calculator')} className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300", activeTab === 'calculator' ? "bg-white/10 text-primary glow-primary shadow-lg" : "text-muted-foreground hover:text-foreground")}>
              <CalculatorIcon size={16} /> Calculator
            </button>
            <button onClick={() => setActiveTab('tools')} className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300", activeTab === 'tools' ? "bg-white/10 text-accent shadow-lg" : "text-muted-foreground hover:text-foreground")}>
              <Wrench size={16} /> Tools
            </button>
            <button onClick={() => setActiveTab('history')} className={cn("flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300", activeTab === 'history' ? "bg-white/10 text-secondary shadow-lg" : "text-muted-foreground hover:text-foreground")}>
              <Clock size={16} /> History
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-grow flex flex-col md:flex-row overflow-hidden relative">
          
          <AnimatePresence mode="wait">
            {activeTab === 'calculator' && (
              <motion.div 
                key="calc"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full h-full flex flex-col md:flex-row"
              >
                {/* Left Column: Calculator */}
                <div className="w-full md:w-[60%] lg:w-[65%] h-full p-4 md:p-6 flex flex-col justify-end border-r border-white/5 bg-black/10">
                  <Calculator 
                    onSaveHistory={addHistory}
                    onSetExplanation={setExplanation}
                  />
                </div>

                {/* Right Column: AI & NL */}
                <div className="w-full md:w-[40%] lg:w-[35%] h-full p-4 md:p-6 flex flex-col bg-gradient-to-b from-transparent to-black/30 overflow-y-auto custom-scrollbar border-t md:border-t-0 border-white/5">
                  <NLCalculator 
                    onSaveHistory={addHistory}
                    onSetExplanation={setExplanation}
                  />
                  <AIExplanation explanation={explanation} />
                </div>
              </motion.div>
            )}

            {activeTab === 'tools' && (
              <motion.div
                key="tools"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="w-full h-full p-4 md:p-6 flex items-center justify-center bg-black/10"
              >
                <div className="w-full max-w-2xl h-[85vh] md:h-[600px]">
                  <ToolsPanel />
                </div>
              </motion.div>
            )}

            {activeTab === 'history' && (
              <motion.div
                key="history"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="w-full h-full p-4 md:p-6 flex items-center justify-center bg-black/10"
              >
                <div className="w-full max-w-2xl h-[85vh] md:h-[600px]">
                  <HistoryPanel 
                    history={enhancedHistory}
                    favorites={favorites}
                    onClearHistory={clearHistory}
                    onToggleFavorite={handleToggleFavorite}
                    onRestore={handleRestore}
                    onRenameFavorite={renameFavorite}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Mobile Bottom Nav */}
        <nav className="md:hidden flex items-center justify-around p-3 bg-black/60 backdrop-blur-xl border-t border-white/5 shrink-0 z-20 pb-safe">
          <button onClick={() => setActiveTab('calculator')} className={cn("flex flex-col items-center gap-1 p-2 rounded-lg transition-colors", activeTab === 'calculator' ? "text-primary" : "text-muted-foreground")}>
            <CalculatorIcon size={20} />
            <span className="text-[10px] font-medium">Calc</span>
          </button>
          <button onClick={() => setActiveTab('tools')} className={cn("flex flex-col items-center gap-1 p-2 rounded-lg transition-colors", activeTab === 'tools' ? "text-accent" : "text-muted-foreground")}>
            <Wrench size={20} />
            <span className="text-[10px] font-medium">Tools</span>
          </button>
          <button onClick={() => setActiveTab('history')} className={cn("flex flex-col items-center gap-1 p-2 rounded-lg transition-colors", activeTab === 'history' ? "text-secondary" : "text-muted-foreground")}>
            <Clock size={20} />
            <span className="text-[10px] font-medium">History</span>
          </button>
        </nav>

      </div>
      <Toaster />
    </div>
  );
}
