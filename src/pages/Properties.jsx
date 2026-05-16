import PropertyCard from '../components/HomePage/PropertyCard';

const Properties = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex flex-col md:flex-row gap-8 mt-8">
      {/* BEGIN: FiltersSidebar */}
      <aside className="w-full md:w-80 flex-shrink-0 bg-white border border-slate-200 rounded-lg p-6 self-start">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Filters</h2>
          <button className="text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
            Clear
          </button>
        </div>
        {/* Price Range */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Price Range (Lakhs)</label>
          <div className="flex justify-between text-sm text-slate-500 mb-2">
            <span>₹0L</span>
            <span>₹500L</span>
          </div>
          <input className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" max="500" min="0" type="range" defaultValue="250"/>
        </div>
        {/* City Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
          <select className="w-full border border-slate-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option>All Cities</option>
            <option>Mumbai</option>
            <option>Pune</option>
          </select>
        </div>
        {/* Bedrooms Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Bedrooms</label>
          <select className="w-full border border-slate-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option>Any</option>
            <option>1 BHK</option>
            <option>2 BHK</option>
            <option>3 BHK</option>
          </select>
        </div>
        {/* Property Type Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Property Type</label>
          <select className="w-full border border-slate-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option>All Types</option>
            <option>Apartment</option>
            <option>Villa</option>
            <option>Commercial</option>
          </select>
        </div>
        {/* Listing Type Dropdown */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Listing Type</label>
          <select className="w-full border border-slate-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
            <option>All</option>
            <option>For Rent</option>
            <option>For Sell</option>
          </select>
        </div>
        {/* Amenities Checklist */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">Amenities</label>
          <div className="space-y-2">
            {['Swimming Pool', 'Gym', 'Parking', 'Garden', 'Security', 'Power Backup', 'Elevator', 'Club House', 'Play Area', 'Park'].map((amenity) => (
              <label key={amenity} className="flex items-center gap-2 text-sm text-slate-600">
                <input className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" type="checkbox"/> {amenity}
              </label>
            ))}
          </div>
        </div>
      </aside>
      {/* END: FiltersSidebar */}

      {/* BEGIN: PropertyGrid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <PropertyCard 
          title="Cozy 2BHK Apartment for Rent"
          price="₹35.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCt_DX4rS5ml2p56v0MyfRDQv0ryFvQIO_cXmzWRfCOe1Xo50NIfcVhaalcL1yUMuHGufAWCNyUj7J9xEcbymLWygKWDMJSVHW6LKiY3krtIq440At7z6rGJDPfUUp_YjgVWCsgEfQK83MJG-K01biPvg6RLQzYP0I_4tP6BWNB6B1J5R71j0IHnYrAGA2eIfQfCK0QjNwvda1HlXbFg17cK-hYozebwW27tJ_hsqVtTNF0Du0jKlnRei-6gIw_jWXkk_NOGFfYcLg"
          beds="2"
          baths="2"
          area="1200 sq ft"
          tags={['For Rent']}
        />
        <PropertyCard 
          title="Premium Residential Plot in Hinjewadi"
          price="₹65.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCOlZMsxTow0lkoBsMJrU4CjW-dLGjZC27q4vME-KdtClm4PlR1LYkTJcGsI148fqmOxfGud7suNcJDoKuJiExjWrLD-Y4adVrh_gkHsjQ03tzzvy0NFbxQmi3KZ-iTDbQHcZxHO2506dhcMoPpcqjwD6MycITY8I6DjA7-57PqN1GPVseiWbPgGRNIiaK2IfCFm19Newp2_ZDTimIveeCX7FARdiCMYNjtvSxQDECPwS7XrG5ItVrds_HAQrgznPA8P8I0Nt2sLsg"
          area="2400 sq ft"
          tags={['For Sell']}
        />
        <PropertyCard 
          title="Spacious 3BHK Independent Villa for..."
          price="₹45.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuDx1aGsDONtaWY5m2V3pd8twvS0BU4IzP0Jp7ymDrZGWf1etXaASibanoxSRs2ME04ez52Jn1ERuDUYgGpCv_4acocah-ls5x7tSl1Vgo8Ce26_qR6Wza4Z0Sktfwg8bfeOgz4yMTb149HeXJ8sDmUTHSeC4-_GHcTb0pUX9NcuXqAU1vfDNgp7xi6-Gm34kVutj0HMUb8fLtPokRr9EnIDMXKHDiWL111g1rx3WUjlsvFnjgWIdYHmvjAG0PI7FaGAghBIkZxqF9E"
          beds="3"
          baths="3"
          area="2000 sq ft"
          tags={['For Rent']}
        />
        <PropertyCard 
          title="Luxurious 4BHK Villa with Sea View"
          price="₹450.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCmMMi0QNp77Gd4s7Drx_5R2M-Q2hu5LThySL1zj4hhdasna5EZ_xHCkGT38Xv9dJZE8sls7pu0xfILPfNNBcHWgZ6z2Q4ij_yZVeRxZoYwzlzcEs7KAx_zNs_HgEEamJGtqsHIZQl4dUggNhGcws7QYaaAHSIwJMYO32YpRWN4X-pHELnBVu18RMQNiwOv13DWiWVxEH4SkjtWxDtl4pGNSjZCNCt218kZ_IYp8fMzHKy3XEl4jjvRqv9twWWL5No6Qn5W_wqYgqM"
          beds="4"
          baths="5"
          area="3500 sq ft"
          tags={['For Sell', 'Featured']}
        />
        <PropertyCard 
          title="Premium 3BHK Apartment in Whitefield"
          price="₹125.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuBycvgCITpvJGveo_SRI8kyEO_q1fyYgv6-uX505UPQ3eWj5BrDrcgv7d_FVwGi-kBQ2Nuncap7e_g1v_flXIEs3dclTMGUbRjxwmbhGaELfkzDPwRfOIciKcccIipXRe21Y_aaf9T4B2Dcfbce8Y6fyAGu2vS98iz6hP8stUKexWlx-s_FHi3hgrVg6HY3Tr1jdmaOYcq_G7gFUS1mMswhGxSdUor1keLvAWmKhEjtXyZpy6Q-Bcjp5W-YWe8oMZK8ICBrGairYIA"
          beds="3"
          baths="3"
          area="1850 sq ft"
          tags={['For Sell', 'Featured']}
        />
        <PropertyCard 
          title="Retail Shop in High Street Mall"
          price="₹150.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuAebfHRdmGM3lQqjH_4R1mg1FKPe9cFmpjBhwy7-Dsbt-yDsnDlHd0U83CTcTBHajWuPxB0WHXc39aa3Nl0uB2Ulz8k_xJt5S1f7M3aF9DWUf4sldwaiB5yALMrB394m0-b483pPjTU1ivp6EoGd-SRsbe7cXLgWBLv7TlcBdu35ly9320zR5dDSkMB5b3jj5RyERqNTexOztXorBEMPSghT8M9RCaZTQ00EywoLkjwQn1EKBwpAddX-EszeOpIBHJ2Lc9Hmq-yJlE"
          baths="1"
          area="800 sq ft"
          tags={['For Sell']}
        />
        <PropertyCard 
          title="Prime Commercial Office Space in..."
          price="₹85.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuA4WGDxg5qBtWnIbnlrfNKMaABGKZeMbQCZD0D9w_UT4-T2SgzVXv_Nihs9oBltbGBFOnz5ae7nXa9rKpVA2pertd-CPDP1_gBvrMDVBjtssZiXzu8Ux820bTd5zKn1gMnxNkN1h5J50cbTTOzbMkFTmIpxBkPeSkd96sbTfzYrlR9BRCpn-4FASxmfvqIHX9NyN5jMeTusdei3ID_Mpzahk85s0QtXYFNXpgeguHaDdY_I00QA2Nn85OX7-Fjrwu2yYYcSIqEvQhs"
          baths="2"
          area="2200 sq ft"
          tags={['For Sell']}
        />
        <PropertyCard 
          title="Ultra Luxury 4BHK Penthouse with Terrace"
          price="₹280.00L"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuDM_yIrW8lP3amIuzPDaPmKtfqny-3gSpV86yOMXNx7sipSzLqXs65SI1uI3KP3foAPPz6pJCRdACAuIS9NkYzgbUVwt1WBixEWKnHPBD7l5yI7fBxGgyrf8zood_Cv7NZu_-OtuOFp3DOgqjFYGSiNVEmq0o51I3EO-Y97zJPQoMS55-NlieJ3ssvNQu5_eAmCqYIOgdOoPP75OdEsiS4ifYbG8HB9jW3C5p5332rfRvYQP9OjkduJ8RwPHm2qmpqEHuRVOmYG3Ls"
          beds="4"
          baths="4"
          area="4200 sq ft"
          tags={['For Sell', 'Featured']}
        />
      </div>
      {/* END: PropertyGrid */}
    </div>
  );
};

export default Properties;
