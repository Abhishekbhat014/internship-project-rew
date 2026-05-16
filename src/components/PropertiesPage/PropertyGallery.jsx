import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

const PropertyGallery = ({ images }) => {
  if (!images || images.length === 0) return null;

  return (
    <div id="section-gallery" className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm scroll-mt-[130px]">
      <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <ImageIcon className="w-5 h-5 text-brand-blue" />
        Property Gallery
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.slice(0, 5).map((img, i) => (
          <img key={i} src={img} className="rounded-md aspect-square object-cover hover:scale-[1.02] transition-transform cursor-pointer" alt={`Gallery ${i + 1}`} />
        ))}
        {images.length > 5 && (
          <div className="relative group rounded-md overflow-hidden aspect-square cursor-pointer">
            <img src={images[5]} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="Gallery More" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold">
              +{images.length - 5} More
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyGallery;
