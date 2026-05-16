import React from 'react';
import { User } from 'lucide-react';

const SellerCard = ({ seller }) => {
  if (!seller) return null;

  return (
    <div id="section-seller" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[130px]">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <User className="w-5 h-5 text-brand-blue" />
        About Seller
      </h3>
      <div className="flex items-center gap-4 mb-6">
        <img src={seller.image} className="w-16 h-16 rounded-md object-cover border-2 border-brand-blue/20" alt="Seller" />
        <div>
          <h4 className="font-bold text-gray-900 text-lg">{seller.name}</h4>
          <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">{seller.title}</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-6">
        {seller.description}
      </p>
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 font-medium">Properties Sold</span>
          <span className="font-bold text-gray-900">{seller.stats.sold}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500 font-medium">Experience</span>
          <span className="font-bold text-gray-900">{seller.stats.experience}</span>
        </div>
      </div>
      <button className="w-full mt-6 py-3 border-2 border-brand-blue text-brand-blue font-bold rounded-md hover:bg-brand-blue hover:text-white transition-all active:scale-95">
        View Profile
      </button>
    </div>
  );
};

export default SellerCard;
