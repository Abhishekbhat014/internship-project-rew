import React from 'react';
import { Link } from 'react-router-dom';

const PropertyDetails = () => {
  return (
    <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Navigation */}
      <div className="mb-6">
        <Link to="/properties" className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
          </svg>
          Back to Properties
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: Property Details */}
        <div className="lg:w-2/3 flex flex-col gap-6">
          {/* Main Image */}
          <div className="relative w-full rounded-2xl overflow-hidden aspect-[16/9] shadow-sm">
            <img alt="Ultra Luxury 4BHK Penthouse with Terrace" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8P_ntSTOb54R7wsSylI-85agqlbn9sdjPA19tV4PYR2p3VStEUF7vbFbcW_VaYZyVk1jQGEWvHGW151PS-EruMfojZdJJIazrHoLsp5KVNlKnM_Opfk0JgBmenvI5n56-z6h3wPPm18TtccABZRb5FyZliZzQoIMYgPeUyNzguA3qMXm8JsNYB3fg-FkJZzLh1kAc-ZCJ2Jnd66A3eLUK8Z0CDrUKDSw6PeYjggSykUeQt1McXOBEY7yikl4twwJ1oJiYKfa1168"/>
            <div className="absolute top-4 left-4">
              <span className="inline-block px-3 py-1 bg-brand-blue text-white text-xs font-semibold rounded-full shadow-sm">Featured</span>
            </div>
          </div>

          {/* Details Card */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">
            {/* Header: Title, Price, Location */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8 pb-8 border-b border-gray-100">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">Ultra Luxury 4BHK Penthouse with Terrace</h1>
                <div className="flex items-center text-gray-500 gap-3">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                    </svg>
                    <span>Hyderabad</span>
                  </div>
                </div>
              </div>
              <div className="text-left md:text-right flex flex-col items-start md:items-end gap-2">
                <span className="text-4xl font-bold text-brand-blue tracking-tight">₹280.00L</span>
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full uppercase tracking-wider">sell</span>
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-8 border-b border-gray-100">
              {/* Bedrooms */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-50 rounded-lg text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Bedrooms</p>
                  <p className="text-lg font-bold text-gray-900">4</p>
                </div>
              </div>
              {/* Bathrooms */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-50 rounded-lg text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Bathrooms</p>
                  <p className="text-lg font-bold text-gray-900">4</p>
                </div>
              </div>
              {/* Area */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-50 rounded-lg text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Area</p>
                  <p className="text-lg font-bold text-gray-900">4200 sq.ft</p>
                </div>
              </div>
              {/* Parking */}
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-50 rounded-lg text-gray-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Parking</p>
                  <p className="text-lg font-bold text-gray-900">3</p>
                </div>
              </div>
            </div>

            {/* Property Type */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Property Type</h3>
              <span className="inline-block px-4 py-1.5 bg-brand-blue text-white text-sm font-medium rounded-full">apartment</span>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                Exclusive penthouse with private terrace and panoramic city views. Premium fittings, smart home features, and world-class amenities. True luxury living.
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Amenities</h3>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">Private Terrace</span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">Jacuzzi</span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">Home Theatre</span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">Smart Home</span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">Gym</span>
                <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">Concierge</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form (Sticky) */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm sticky top-28">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Interested in this property?</h2>
            <form className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="name">Name</label>
                <input className="w-full rounded-lg border-gray-300 shadow-sm focus:border-brand-blue focus:ring-brand-blue focus:ring focus:ring-opacity-50 transition-colors px-4 py-2.5 bg-white border" id="name" name="name" type="text"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email</label>
                <input className="w-full rounded-lg border-gray-300 shadow-sm focus:border-brand-blue focus:ring-brand-blue focus:ring focus:ring-opacity-50 transition-colors px-4 py-2.5 bg-white border" id="email" name="email" type="email"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="phone">Phone</label>
                <input className="w-full rounded-lg border-gray-300 shadow-sm focus:border-brand-blue focus:ring-brand-blue focus:ring focus:ring-opacity-50 transition-colors px-4 py-2.5 bg-white border" id="phone" name="phone" type="tel"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="message">Message</label>
                <textarea className="w-full rounded-lg border-gray-300 shadow-sm focus:border-brand-blue focus:ring-brand-blue focus:ring focus:ring-opacity-50 transition-colors px-4 py-2.5 bg-white border resize-none" id="message" name="message" placeholder="I'm interested in this property..." rows="4"></textarea>
              </div>
              <button className="w-full py-3 px-4 bg-brand-blue text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors shadow-sm mt-2" type="button">
                Send Inquiry
              </button>
            </form>

            {/* Contact Info List */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <div className="flex items-center text-gray-700">
                <svg className="w-5 h-5 mr-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center text-gray-700">
                <svg className="w-5 h-5 mr-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
                <a className="hover:text-brand-blue transition-colors" href="mailto:info@realestate.com">info@realestate.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PropertyDetails;
