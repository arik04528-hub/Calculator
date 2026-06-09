export type Operation = '+' | '-' | '×' | '÷' | '%' | '^' | 'root' | 'none';

export function evaluateExpression(a: number, b: number, op: Operation): number {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '×': return a * b;
    case '÷':
      if (b === 0) throw new Error("Division by zero");
      return a / b;
    case '%': return a * (b / 100);
    case '^': return Math.pow(a, b);
    case 'root': return Math.pow(b, 1 / a);
    case 'none': return b;
    default: return b;
  }
}

export function formatResult(value: number, maxDigits: number = 12): string {
  if (!isFinite(value)) return "Error";
  
  let str = value.toString();
  if (str.length > maxDigits) {
    str = value.toPrecision(maxDigits - 4);
  }
  
  return str.replace(/\.0+$/, '').replace(/(\.\d*?[1-9])0+$/, '$1');
}

export function calculateScientific(value: number, func: string, isInverse: boolean = false, isDegreeMode: boolean = true): number {
  const rad = isDegreeMode ? value * (Math.PI / 180) : value;
  
  switch (func) {
    case 'sin': return isInverse ? Math.asin(value) * (isDegreeMode ? 180 / Math.PI : 1) : Math.sin(rad);
    case 'cos': return isInverse ? Math.acos(value) * (isDegreeMode ? 180 / Math.PI : 1) : Math.cos(rad);
    case 'tan': return isInverse ? Math.atan(value) * (isDegreeMode ? 180 / Math.PI : 1) : Math.tan(rad);
    case 'log': return isInverse ? Math.pow(10, value) : Math.log10(value);
    case 'ln': return isInverse ? Math.exp(value) : Math.log(value);
    case '√': return Math.sqrt(value);
    case 'x²': return value * value;
    case '1/x': return 1 / value;
    default: return value;
  }
}
