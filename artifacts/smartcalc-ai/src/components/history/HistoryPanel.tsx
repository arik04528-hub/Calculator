import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HistoryItem } from '@/hooks/useHistory';
import { exportHistoryToPDF } from '@/lib/pdfExport';
import { Star, Trash2, Download, FileText, ChevronRight, Calculator } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HistoryPanelProps {
  history: HistoryItem[];
  favorites: HistoryItem[];
  onClearHistory: () => void;
  onToggleFavorite: (id: string) => void;
  onRestore: (item: HistoryItem) => void;
  onRenameFavorite: (id: string, newName: string) => void;
}

export function HistoryPanel({
  history,
  favorites,
  onClearHistory,
  onToggleFavorite,
  onRestore,
  onRenameFavorite
}: HistoryPanelProps) {
  const [activeTab, setActiveTab] = useState<'history' | 'favorites'>('history');

  const items = activeTab === 'history' ? history : favorites;

  const typeColors = {
    standard: 'bg-primary/20 text-primary border-primary/30',
    scientific: 'bg-accent/20 text-accent border-accent/30',
    nl: 'bg-secondary/20 text-secondary border-secondary/30'
  };

  return (
    <div className="w-full h-full flex flex-col glass-panel rounded-xl overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-white/5 bg-black/20">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('history')}
            className={cn(
              "text-sm font-semibold uppercase tracking-wider transition-colors",
              activeTab === 'history' ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            History
          </button>
          <button
            onClick={() => setActiveTab('favorites')}
            className={cn(
              "text-sm font-semibold uppercase tracking-wider transition-colors",
              activeTab === 'favorites' ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Favorites
          </button>
        </div>

        <div className="flex gap-2">
          {activeTab === 'history' && history.length > 0 && (
            <>
              <button
                onClick={() => exportHistoryToPDF(history)}
                className="text-muted-foreground hover:text-primary transition-colors p-1"
                title="Export to PDF"
              >
                <Download size={18} />
              </button>
              <button
                onClick={onClearHistory}
                className="text-muted-foreground hover:text-destructive transition-colors p-1"
                title="Clear History"
              >
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex-grow overflow-y-auto p-2 space-y-2 custom-scrollbar">
        <AnimatePresence initial={false}>
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-muted-foreground p-8 text-center"
            >
              <FileText size={32} className="mb-3 opacity-20" />
              <p>No {activeTab} yet.</p>
            </motion.div>
          ) : (
            items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: i * 0.05 }}
                className="group relative p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex flex-col gap-2 cursor-pointer"
                onClick={() => onRestore(item)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={cn("text-[10px] px-2 py-0.5 rounded-full border", typeColors[item.type])}>
                      {item.type}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item.id);
                    }}
                    className={cn(
                      "transition-colors",
                      item.isFavorite ? "text-accent" : "text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100"
                    )}
                  >
                    <Star size={16} fill={item.isFavorite ? "currentColor" : "none"} />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-foreground truncate max-w-[70%]">
                    {item.expression}
                  </div>
                  <div className="flex items-center gap-2 text-primary font-mono">
                    <span>=</span>
                    <span className="text-lg">{item.result}</span>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
