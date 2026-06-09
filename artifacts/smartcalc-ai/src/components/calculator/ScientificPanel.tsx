import { motion } from 'framer-motion';
import { CalcButton } from './CalcButton';

interface ScientificPanelProps {
  onFunction: (func: string) => void;
  isInverse: boolean;
  toggleInverse: () => void;
  isDegreeMode: boolean;
  toggleDegreeMode: () => void;
}

export function ScientificPanel({ onFunction, isInverse, toggleInverse, isDegreeMode, toggleDegreeMode }: ScientificPanelProps) {
  return (
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="grid grid-cols-5 gap-2 md:gap-3 mb-2 md:mb-3 overflow-hidden"
    >
      <CalcButton variant="scientific" onClick={toggleDegreeMode} className="text-xs">
        {isDegreeMode ? 'DEG' : 'RAD'}
      </CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('sin')}>
        {isInverse ? 'asin' : 'sin'}
      </CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('cos')}>
        {isInverse ? 'acos' : 'cos'}
      </CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('tan')}>
        {isInverse ? 'atan' : 'tan'}
      </CalcButton>
      <CalcButton variant="scientific" onClick={toggleInverse}>
        {isInverse ? 'inv' : 'INV'}
      </CalcButton>

      <CalcButton variant="scientific" onClick={() => onFunction('ln')}>ln</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('log')}>log</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('√')}>√</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('x²')}>x²</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('^')}>xʸ</CalcButton>

      <CalcButton variant="scientific" onClick={() => onFunction('π')}>π</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('e')}>e</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('(')}>(</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction(')')}>)</CalcButton>
      <CalcButton variant="scientific" onClick={() => onFunction('1/x')}>1/x</CalcButton>
    </motion.div>
  );
}
