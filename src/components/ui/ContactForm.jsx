import React from "react";
import {
  ForwardIcon,
  MessageSquareIcon,
  PhoneIcon,
  MailIcon,
  UserIcon,
} from "lucide-react";

const ContactForm = () => {
  return (
    <div className="flex-1 bg-white rounded-md border border-gray-100 shadow-sm overflow-hidden">
      {/* Banner heading */}
      <div className="bg-blue-50/70 border-b border-gray-100 px-8 py-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">Get In Touch</h2>
        <p className="text-sm text-gray-500">
          Have questions? We&apos;d love to hear from you. Send us a message and
          we&apos;ll respond as soon as possible.
        </p>
      </div>

      {/* Form content */}
      <div className="p-8">
        <form>
          {/* Name */}
          <div className="mb-4 relative">
            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              className="w-full border border-gray-200 rounded-md shadow-sm outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue text-sm py-2 pl-9 pr-3 transition-colors duration-200"
              type="text"
              placeholder="Full Name"
            />
          </div>

          {/* Email */}
          <div className="mb-4 relative">
            <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              className="w-full border border-gray-200 rounded-md shadow-sm outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue text-sm py-2 pl-9 pr-3 transition-colors duration-200"
              type="email"
              placeholder="Email Address"
            />
          </div>

          {/* Phone */}
          <div className="mb-4 relative">
            <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <input
              className="w-full border border-gray-200 rounded-md shadow-sm outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue text-sm py-2 pl-9 pr-3 transition-colors duration-200"
              type="tel"
              placeholder="Phone Number"
            />
          </div>

          {/* Message */}
          <div className="mb-6 relative">
            <MessageSquareIcon className="absolute left-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
            <textarea
              className="w-full border border-gray-200 rounded-md shadow-sm outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue text-sm py-2 pl-9 pr-3 transition-colors duration-200 resize-none"
              rows="6"
              placeholder="Message..."
            ></textarea>
          </div>

          <button
            className="w-full bg-brand-blue text-white py-3 px-4 rounded-md text-sm font-medium hover:bg-blue-800 transition flex items-center justify-center gap-2"
            type="submit"
          >
            <ForwardIcon className="w-4 h-4" />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
