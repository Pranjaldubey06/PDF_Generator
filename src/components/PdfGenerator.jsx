import React, { useState } from "react";
import { jsPDF } from "jspdf";

export default function PdfGenerator() {
  const [heading, setHeading] = useState("");
  const [paragraph, setParagraph] = useState("");

  const generatePDF = () => {
    const doc = new jsPDF();

  
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(heading, 20, 30);

    
    doc.setFont("times", "normal");
    doc.setFontSize(12);
    doc.text(paragraph, 20, 50, { maxWidth: 170 });

    doc.save("document.pdf");
  };

  return (
    <>
 
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
     
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
       
        <h2 className="text-xl font-bold mb-4 text-center">PDF Generator</h2>

        
        <input
          type="text"
          placeholder="Enter Heading"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          className="w-full p-2 mb-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        
        <textarea
          placeholder="Enter Paragraph"
          value={paragraph}
          onChange={(e) => setParagraph(e.target.value)}
          className="w-full p-2 mb-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          rows="4"
        ></textarea>

     
        <button
          onClick={generatePDF}
          className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
        >
          Generate PDF
        </button>
      </div>
    </div>
    </>
  );
}
