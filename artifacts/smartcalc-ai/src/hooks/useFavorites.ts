import { useState, useCallback, useEffect } from 'react';
import { HistoryItem } from './useHistory';

export function useFavorites() {
  const [favorites, setFavorites] = useState<HistoryItem[]>(() => {
    try {
      const stored = localStorage.getItem('smartcalc_favorites');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('smartcalc_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = useCallback((item: HistoryItem) => {
    setFavorites(prev => {
      if (prev.some(f => f.id === item.id)) return prev;
      return [...prev, item];
    });
  }, []);

  const removeFavorite = useCallback((id: string) => {
    setFavorites(prev => prev.filter(item => item.id !== id));
  }, []);

  const renameFavorite = useCallback((id: string, newName: string) => {
    setFavorites(prev => prev.map(item => 
      item.id === id ? { ...item, expression: newName } : item // simplified
    ));
  }, []);

  return { favorites, addFavorite, removeFavorite, renameFavorite };
}
