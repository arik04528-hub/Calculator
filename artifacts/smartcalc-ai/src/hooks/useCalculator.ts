import { useState, useCallback } from 'react';
import { Operation, evaluateExpression, formatResult } from '../lib/calcEngine';

export function useCalculator() {
  const [currentValue, setCurrentValue] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<Operation>('none');
  const [isNewInput, setIsNewInput] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [lastCalculation, setLastCalculation] = useState<{a: number, b: number, op: Operation, result: number} | null>(null);

  const clear = useCallback(() => {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperation('none');
    setIsNewInput(true);
    setError(false);
    setLastCalculation(null);
  }, []);

  const inputDigit = useCallback((digit: string) => {
    if (error) clear();
    
    if (isNewInput) {
      setCurrentValue(digit === '.' ? '0.' : digit);
      setIsNewInput(false);
    } else {
      if (digit === '.' && currentValue.includes('.')) return;
      setCurrentValue(currentValue + digit);
    }
  }, [currentValue, isNewInput, error, clear]);

  const performOperation = useCallback((nextOp: Operation) => {
    if (error) clear();

    const current = parseFloat(currentValue);

    if (previousValue === null) {
      setPreviousValue(currentValue);
    } else if (operation !== 'none' && !isNewInput) {
      const previous = parseFloat(previousValue);
      try {
        const result = evaluateExpression(previous, current, operation);
        const formatted = formatResult(result);
        setCurrentValue(formatted);
        setPreviousValue(formatted);
        setLastCalculation({ a: previous, b: current, op: operation, result });
      } catch (e) {
        setCurrentValue('Error');
        setError(true);
      }
    }

    setOperation(nextOp);
    setIsNewInput(true);
  }, [currentValue, previousValue, operation, isNewInput, error, clear]);

  const calculate = useCallback(() => {
    if (error || operation === 'none' || previousValue === null) return;

    const previous = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    try {
      const result = evaluateExpression(previous, current, operation);
      const formatted = formatResult(result);
      setCurrentValue(formatted);
      setPreviousValue(null);
      setOperation('none');
      setIsNewInput(true);
      setLastCalculation({ a: previous, b: current, op: operation, result });
      return { expression: `${previous} ${operation} ${current}`, result: formatted };
    } catch (e) {
      setCurrentValue('Error');
      setError(true);
    }
  }, [currentValue, previousValue, operation, error]);

  const toggleSign = useCallback(() => {
    if (error) return;
    setCurrentValue(prev => (parseFloat(prev) * -1).toString());
  }, [error]);

  const applyPercent = useCallback(() => {
    if (error) return;
    setCurrentValue(prev => (parseFloat(prev) / 100).toString());
  }, [error]);

  return {
    currentValue,
    previousValue,
    operation,
    error,
    lastCalculation,
    clear,
    inputDigit,
    performOperation,
    calculate,
    toggleSign,
    applyPercent
  };
}
