export interface NLParsedResult {
  result: number;
  explanation: string;
  originalText: string;
}

export function parseNLExpression(text: string): NLParsedResult | null {
  const lower = text.toLowerCase().trim();
  
  // Pattern 1: X% of Y
  const percOfMatch = lower.match(/^(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)$/);
  if (percOfMatch) {
    const x = parseFloat(percOfMatch[1]);
    const y = parseFloat(percOfMatch[2]);
    const result = y * (x / 100);
    return {
      result,
      explanation: `Calculated ${x}% of ${y}: ${y} × ${x/100} = ${result}`,
      originalText: text
    };
  }

  // Pattern 2: X + Y% GST/tax/VAT
  const addTaxMatch = lower.match(/^(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)\s*%\s*(gst|tax|vat)?$/);
  if (addTaxMatch) {
    const x = parseFloat(addTaxMatch[1]);
    const y = parseFloat(addTaxMatch[2]);
    const label = addTaxMatch[3] || 'tax';
    const amount = x * (y / 100);
    const result = x + amount;
    return {
      result,
      explanation: `Added ${y}% ${label} to ${x}:\nTax amount = ${x} × ${y/100} = ${amount}\nTotal = ${x} + ${amount} = ${result}`,
      originalText: text
    };
  }

  // Pattern 3: X - Y% discount
  const discountMatch = lower.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*%\s*(discount|off)?$/);
  if (discountMatch) {
    const x = parseFloat(discountMatch[1]);
    const y = parseFloat(discountMatch[2]);
    const amount = x * (y / 100);
    const result = x - amount;
    return {
      result,
      explanation: `Subtracted ${y}% discount from ${x}:\nDiscount amount = ${x} × ${y/100} = ${amount}\nTotal = ${x} - ${amount} = ${result}`,
      originalText: text
    };
  }
  
  // Basic math eval fallback
  try {
    const sanitized = lower.replace(/[^0-9+\-*/(). ]/g, '');
    if (sanitized && sanitized !== lower) {
      // It had some text, maybe we should ignore if it's not a pure math expression
    } else if (sanitized) {
      // Danger! eval is evil, but let's implement a very simple safe evaluator or use Function
      const f = new Function(`return ${sanitized}`);
      const result = f();
      return {
        result,
        explanation: `Evaluated arithmetic expression: ${sanitized} = ${result}`,
        originalText: text
      };
    }
  } catch (e) {
    // Ignore
  }

  return null;
}
