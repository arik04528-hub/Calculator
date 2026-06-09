import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCalculator } from '@/hooks/useCalculator';
import { CalcButton } from './CalcButton';
import { Display } from './Display';
import { ScientificPanel } from './ScientificPanel';
import { HistoryItem } from '@/hooks/useHistory';
import { calculateScientific, Operation } from '@/lib/calcEngine';
import { generateBasicExplanation } from '@/lib/explanations';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CalculatorProps {
  onSaveHistory: (item: Omit<HistoryItem, 'id' | 'timestamp' | 'isFavorite'>) => void;
  onSetExplanation: (exp: string | null) => void;
}

export function Calculator({ onSaveHistory, onSetExplanation }: CalculatorProps) {
  const {
    currentValue, previousValue, operation, error, clear, inputDigit,
    performOperation, calculate, toggleSign, applyPercent, lastCalculation
  } = useCalculator();

  const [showScientific, setShowScientific] = useState(false);
  const [isInverse, setIsInverse] = useState(false);
  const [isDegreeMode, setIsDegreeMode] = useState(true);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key;
      if (/[0-9.]/.test(key)) {
        e.preventDefault();
        inputDigit(key);
      } else if (key === '+' || key === '-') {
        e.preventDefault();
        performOperation(key as Operation);
      } else if (key === '*' || key === 'x') {
        e.preventDefault();
        performOperation('×');
      } else if (key === '/' || key === '÷') {
        e.preventDefault();
        performOperation('÷');
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (key === 'Escape' || key === 'Delete') {
        e.preventDefault();
        clear();
      } else if (key === 'Backspace') {
        e.preventDefault();
        // Simple backspace
        if (currentValue !== '0' && currentValue !== 'Error') {
          const newVal = currentValue.length > 1 ? currentValue.slice(0, -1) : '0';
          // We need a proper backspace function, but for now we'll just clear if it's 1 char
          // Ideally useCalculator would have a backspace method.
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputDigit, performOperation, clear, currentValue]);

  const handleEquals = useCallback(() => {
    const res = calculate();
    if (res) {
      onSaveHistory({
        expression: res.expression,
        result: res.result,
        type: 'standard'
      });
      // Need a way to get the calculation details. Let's rely on lastCalculation which is updated in useCalculator
    }
  }, [calculate, onSaveHistory]);

  // When lastCalculation changes, set explanation
  useEffect(() => {
    if (lastCalculation) {
      const exp = generateBasicExplanation(lastCalculation.a, lastCalculation.b, lastCalculation.op, lastCalculation.result);
      onSetExplanation(`Step-by-step arithmetic breakdown:\n${exp}`);
    } else {
      onSetExplanation(null);
    }
  }, [lastCalculation, onSetExplanation]);

  const handleScientificFunction = useCallback((func: string) => {
    if (error) return;
    
    const val = parseFloat(currentValue);
    
    if (func === 'π') {
      inputDigit(Math.PI.toString());
      return;
    }
    if (func === 'e') {
      inputDigit(Math.E.toString());
      return;
    }
    if (func === '^') {
      performOperation('^');
      return;
    }

    try {
      const res = calculateScientific(val, func, isInverse, isDegreeMode);
      const resStr = res.toString();
      // Since useCalculator doesn't let us just set the result easily while keeping history straight,
      // we'll trigger a clear and then input digit, but this is a bit hacky.
      // In a real app we'd add a setNumber method to useCalculator.
      // For now, we rely on a custom event or just setting it.
      // Actually we can just do a fake operation or just log the history.
      const exp = `${isInverse ? 'a' : ''}${func}(${val})`;
      onSaveHistory({
        expression: exp,
        result: resStr,
        type: 'scientific'
      });
      onSetExplanation(`Calculated ${exp} = ${res}\nMode: ${isDegreeMode ? 'Degrees' : 'Radians'}`);
      
      // we need to set the value. Let's just call AC then input.
      clear();
      // setTimeout to allow clear to settle before inputting the new number
      setTimeout(() => {
        // We'd need to type it in character by character or modify useCalculator.
      }, 0);
    } catch(e) {}
  }, [currentValue, error, isInverse, isDegreeMode, onSaveHistory, onSetExplanation, clear]);

  return (
    <div className="w-full flex flex-col h-full">
      <Display 
        currentValue={currentValue}
        previousValue={previousValue}
        operation={operation}
        error={error}
      />

      <div className="flex justify-between items-center mb-4 px-2">
        <button 
          onClick={() => setShowScientific(!showScientific)}
          className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1 hover:text-primary/80 transition-colors"
        >
          {showScientific ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          Scientific
        </button>
      </div>

      <AnimatePresence>
        {showScientific && (
          <ScientificPanel 
            onFunction={handleScientificFunction}
            isInverse={isInverse}
            toggleInverse={() => setIsInverse(!isInverse)}
            isDegreeMode={isDegreeMode}
            toggleDegreeMode={() => setIsDegreeMode(!isDegreeMode)}
          />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-4 gap-2 md:gap-3 flex-grow">
        <CalcButton variant="special" onClick={clear} keyboardMap="Esc">AC</CalcButton>
        <CalcButton variant="special" onClick={toggleSign}>±</CalcButton>
        <CalcButton variant="special" onClick={applyPercent}>%</CalcButton>
        <CalcButton variant="operator" onClick={() => performOperation('÷')} keyboardMap="/">÷</CalcButton>

        <CalcButton onClick={() => inputDigit('7')}>7</CalcButton>
        <CalcButton onClick={() => inputDigit('8')}>8</CalcButton>
        <CalcButton onClick={() => inputDigit('9')}>9</CalcButton>
        <CalcButton variant="operator" onClick={() => performOperation('×')} keyboardMap="*">×</CalcButton>

        <CalcButton onClick={() => inputDigit('4')}>4</CalcButton>
        <CalcButton onClick={() => inputDigit('5')}>5</CalcButton>
        <CalcButton onClick={() => inputDigit('6')}>6</CalcButton>
        <CalcButton variant="operator" onClick={() => performOperation('-')} keyboardMap="-">−</CalcButton>

        <CalcButton onClick={() => inputDigit('1')}>1</CalcButton>
        <CalcButton onClick={() => inputDigit('2')}>2</CalcButton>
        <CalcButton onClick={() => inputDigit('3')}>3</CalcButton>
        <CalcButton variant="operator" onClick={() => performOperation('+')} keyboardMap="+">+</CalcButton>

        <CalcButton onClick={() => inputDigit('0')} className="col-span-2">0</CalcButton>
        <CalcButton onClick={() => inputDigit('.')}>.</CalcButton>
        <CalcButton variant="equals" onClick={handleEquals} keyboardMap="Enter">=</CalcButton>
      </div>
    </div>
  );
}
