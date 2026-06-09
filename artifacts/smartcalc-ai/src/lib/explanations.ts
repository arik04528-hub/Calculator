export function generateBasicExplanation(a: number, b: number, op: string, result: number): string {
  switch (op) {
    case '+': return `${a} plus ${b} equals ${result}`;
    case '-': return `${a} minus ${b} equals ${result}`;
    case '×': return `${a} multiplied by ${b} equals ${result}`;
    case '÷': return `${a} divided by ${b} equals ${result}`;
    case '%': return `${a} modulo ${b} equals ${result} (if considering % as modulo) or ${a} * ${b}% = ${result}`;
    case '^': return `${a} raised to the power of ${b} equals ${result}`;
    default: return `${a} ${op} ${b} = ${result}`;
  }
}
