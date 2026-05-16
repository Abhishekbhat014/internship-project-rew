import React from 'react';
import { PhoneCall } from 'lucide-react';

const InquireNowCard = () => {
  return (
    <div id="section-contact" className="scroll-mt-[130px]">
      <div className="bg-white rounded-md border border-gray-100 p-6 md:p-8 shadow-sm sticky top-[130px]">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Inquire Now</h2>
        <form className="space-y-4 mb-8">
          <div>
            <input className="w-full rounded-md border-gray-200 shadow-sm focus:border-brand-blue focus:ring-brand-blue transition-all px-4 py-3 bg-gray-50/50 border" id="name" name="name" type="text" placeholder="Full Name" />
          </div>
          <div>
            <input className="w-full rounded-md border-gray-200 shadow-sm focus:border-brand-blue focus:ring-brand-blue transition-all px-4 py-3 bg-gray-50/50 border" id="email" name="email" type="email" placeholder="Email Address" />
          </div>
          <div>
            <input className="w-full rounded-md border-gray-200 shadow-sm focus:border-brand-blue focus:ring-brand-blue transition-all px-4 py-3 bg-gray-50/50 border" id="phone" name="phone" type="tel" placeholder="Phone Number" />
          </div>
          <div>
            <textarea className="w-full rounded-md border-gray-200 shadow-sm focus:border-brand-blue focus:ring-brand-blue transition-all px-4 py-3 bg-gray-50/50 border resize-none" id="message" name="message" placeholder="Message" rows="4"></textarea>
          </div>
          <button className="w-full py-4 px-4 bg-brand-blue text-white font-bold rounded-md hover:bg-blue-800 transition-all shadow-lg active:scale-95" type="button">
            Send Message
          </button>
        </form>

        {/* Contact Info List */}
        <div className="border-t border-gray-100 pt-6 space-y-4">
          <div className="flex items-center text-gray-700 group cursor-pointer">
            <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center mr-3 group-hover:bg-brand-blue group-hover:text-white transition-colors">
              <PhoneCall className="w-5 h-5" />
            </div>
            <span className="font-bold">+91 98765 43210</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InquireNowCard;
