import React from 'react';
import { FileText } from 'lucide-react';

const DescriptionCard = ({ text }) => {
  return (
    <div id="section-description" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[130px]">
      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <FileText className="w-5 h-5 text-brand-blue" />
        Description
      </h3>
      <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
        {text}
      </p>
    </div>
  );
};

export default DescriptionCard;
