import React from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import OrderPage from '../OrderPage';
import './DownloadReceiptPdf.css'

const DownloadReceiptPdf = ({ children }) => {
  const handleDownloadPDF = () => {
    const input = document.getElementById('pdf-content');
    if (!input) {
      console.error("Element with id 'pdf-content' not found!");
      return;
    }

    // Adding a slight delay to ensure all elements are loaded
    setTimeout(() => {
      html2canvas(input, {
        scale: 2, // Improve resolution
        useCORS: true,
        allowTaint: true, 
        scrollX: -window.scrollX, 
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.offsetWidth, // Match page width
        windowHeight: document.documentElement.offsetHeight, // Match page height
      }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save('order-receipt.pdf');
      });
    }, 500); // Adjusting delay
  };

  return (
    <div className="downloading-pdf">
      <div id="pdf-content">{children}</div>
      <button className="download-button" onClick={handleDownloadPDF}>Download PDF of this receipt</button>
    </div>
  );
};

export default DownloadReceiptPdf;
