import React from 'react';

const PostProperty = () => {
  return (
    <main className="flex-grow w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">List Your Property</h1>
        <p className="text-gray-500 text-lg">Fill in the details below to list your property for sale or rent</p>
      </div>

      <form action="#" className="space-y-8" method="POST">
        {/* BEGIN: BasicInformationSection */}
        <div className="bg-white rounded-md border border-gray-200 p-6 md:p-8 form-section-card shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-1">Basic Information</h2>
          <p className="text-gray-500 text-sm mb-6">Provide essential details about your property</p>
          
          <div className="space-y-5">
            {/* Property Title */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="property-title">Property Title *</label>
              <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="property-title" name="property-title" placeholder="e.g., Luxurious 3BHK Apartment in Prime Location" type="text"/>
            </div>
            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="description">Description *</label>
              <textarea className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 resize-y border" id="description" name="description" placeholder="Describe your property in detail..." rows="4"></textarea>
            </div>
            {/* Type & Listing Dropdowns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="property-type">Property Type *</label>
                <select className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 bg-white text-gray-700 border" id="property-type" name="property-type">
                  <option value="apartment">apartment</option>
                  <option value="villa">villa</option>
                  <option value="commercial">commercial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="listing-type">Listing Type *</label>
                <select className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 bg-white text-gray-700 border" id="listing-type" name="listing-type">
                  <option value="sale">For sale</option>
                  <option value="rent">For rent</option>
                </select>
              </div>
            </div>
            {/* Price */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="price">Price (₹) *</label>
              <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="price" name="price" placeholder="e.g., 5000000" type="number"/>
              <p className="mt-1.5 text-sm text-gray-500">Enter price in Rupees (e.g., 50,00,000)</p>
            </div>
          </div>
        </div>
        {/* END: BasicInformationSection */}

        {/* BEGIN: PropertyDetailsSection */}
        <div className="bg-white rounded-md border border-gray-200 p-6 md:p-8 form-section-card shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-1">Property Details</h2>
          <p className="text-gray-500 text-sm mb-6">Specify the features of your property</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {/* Area */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="area">Area (sq.ft)</label>
              <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="area" name="area" placeholder="e.g., 1500" type="number"/>
            </div>
            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="bedrooms">Bedrooms</label>
              <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="bedrooms" name="bedrooms" placeholder="e.g., 3" type="number"/>
            </div>
            {/* Bathrooms */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="bathrooms">Bathrooms</label>
              <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="bathrooms" name="bathrooms" placeholder="e.g., 2" type="number"/>
            </div>
            {/* Parking Spaces */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="parking">Parking Spaces</label>
              <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="parking" name="parking" placeholder="e.g., 1" type="number"/>
            </div>
          </div>
          {/* Amenities */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Amenities</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                'Swimming Pool', 'Gym', 'Garden', 'Security', 'Power Backup',
                'Lift', 'Club House', 'Park', 'Parking', 'CCTV'
              ].map((amenity) => (
                <label key={amenity} className="flex items-center p-3 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50 transition-colors">
                  <input className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" type="checkbox"/>
                  <span className="ml-3 text-sm text-gray-700">{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        {/* END: PropertyDetailsSection */}

        {/* BEGIN: LocationSection */}
        <div className="bg-white rounded-md border border-gray-200 p-6 md:p-8 form-section-card shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-1">Location</h2>
          <p className="text-gray-500 text-sm mb-6">Where is your property located?</p>
          
          <div className="space-y-5">
            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="address">Address *</label>
              <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="address" name="address" placeholder="Street address" type="text"/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* City */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="city">City *</label>
                <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="city" name="city" placeholder="e.g., Mumbai" type="text"/>
              </div>
              {/* State */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="state">State</label>
                <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="state" name="state" placeholder="e.g., Maharashtra" type="text"/>
              </div>
              {/* Pincode */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="pincode">Pincode</label>
                <input className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm px-4 py-2.5 border" id="pincode" name="pincode" placeholder="e.g., 400001" type="text"/>
              </div>
            </div>
          </div>
        </div>
        {/* END: LocationSection */}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <button className="flex-1 bg-[#0f4eb3] text-white py-3 px-6 rounded-md font-medium text-base hover:bg-blue-800 transition-colors shadow-sm order-1 sm:order-none" type="submit">
            Submit Property
          </button>
          <button className="w-full sm:w-auto bg-white border border-gray-300 text-gray-700 py-3 px-8 rounded-md font-medium text-base hover:bg-gray-50 transition-colors shadow-sm order-2 sm:order-none" type="button">
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
};

export default PostProperty;
