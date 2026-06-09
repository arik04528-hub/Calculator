import jsPDF from 'jspdf';
import { HistoryItem } from '../hooks/useHistory';

export function exportHistoryToPDF(history: HistoryItem[]) {
  const doc = new jsPDF();
  
  doc.setFontSize(20);
  doc.text('SmartCalc AI History', 14, 22);
  
  doc.setFontSize(10);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);
  
  let y = 40;
  
  history.forEach((item, i) => {
    if (y > 280) {
      doc.addPage();
      y = 20;
    }
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`[${item.type.toUpperCase()}] ${new Date(item.timestamp).toLocaleString()}`, 14, y);
    
    y += 6;
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text(`${item.expression} = ${item.result}`, 14, y);
    
    y += 12;
  });
  
  doc.save('SmartCalc-History.pdf');
}
