import { ChevronLeft } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import OverviewCard from '../components/PropertiesPage/OverviewCard';
import PropertyGallery from '../components/PropertiesPage/PropertyGallery';
import LocationCard from '../components/PropertiesPage/LocationCard';
import DescriptionCard from '../components/PropertiesPage/DescriptionCard';
import AmenitiesCard from '../components/PropertiesPage/AmenitiesCard';
import FloorPlanCard from '../components/PropertiesPage/FloorPlanCard';
import SellerCard from '../components/PropertiesPage/SellerCard';
import InquireNowCard from '../components/PropertiesPage/InquireNowCard';
import ReviewsCard from '../components/PropertiesPage/ReviewsCard';

const PROPERTY_DATA = {
  id: "1",
  title: "Ultra Luxury 4BHK Penthouse with Terrace",
  price: "₹280.00L",
  location: {
    city: "Hyderabad",
    area: "Jubilee Hills",
    fullAddress: "Jubilee Hills, Hyderabad, Telangana",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hyderabad+Luxury+Penthouse"
  },
  listingType: "for sale",
  isFeatured: true,
  mainImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8P_ntSTOb54R7wsSylI-85agqlbn9sdjPA19tV4PYR2p3VStEUF7vbFbcW_VaYZyVk1jQGEWvHGW151PS-EruMfojZdJJIazrHoLsp5KVNlKnM_Opfk0JgBmenvI5n56-z6h3wPPm18TtccABZRb5FyZliZzQoIMYgPeUyNzguA3qMXm8JsNYB3fg-FkJZzLh1kAc-ZCJ2Jnd66A3eLUK8Z0CDrUKDSw6PeYjggSykUeQt1McXOBEY7yikl4twwJ1oJiYKfa1168",
  specs: {
    bedrooms: 4,
    bathrooms: 4,
    area: "4200 sq.ft",
    parking: 3,
    foundingYear: 2024
  },
  type: "apartment",
  description: "Experience unparalleled luxury in this stunning 4BHK penthouse located in the prestigious Jubilee Hills. Spanning over 4200 sq.ft, this architectural masterpiece features a massive private terrace with breath-taking city views, floor-to-ceiling glass windows, and ultra-premium Italian marble throughout.\n\nThe property comes equipped with a state-of-the-art smart home system, a private climate-controlled wine cellar, and a dedicated home cinema room. Every detail has been meticulously crafted for the discerning homeowner.",
  gallery: [
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1600607687940-4e524cb35a5a?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=400&q=80"
  ],
  amenities: [
    "Partial Power Backup", "Community Hall", "Swimming Pool", "Indoor Games", 
    "Piped Gas Connection", "Water Storage", "24x7 CCTV Surveillance", 
    "Gymnasium", "Club House", "Open Air Theatre"
  ],
  reviews: {
    overall: 4.8,
    locationName: "Thirumalashettyhally",
    projectTitle: "United Green Woods Ratings & Reviews",
    distribution: [
      { stars: 5, percent: 75 },
      { stars: 4, percent: 25 },
      { stars: 3, percent: 0 },
      { stars: 2, percent: 0 },
      { stars: 1, percent: 0 },
    ],
    categories: [
      { label: "Connectivity", rating: "5/5" },
      { label: "Neighbourhood", rating: "5/5" },
      { label: "Safety", rating: "4.5/5" },
      { label: "Livability", rating: "4.8/5" },
    ],
    pros: ["Affordable price", "Proximity to schools", "Connectivity to IT hubs"],
    cons: ["Safety concerns", "Ongoing road construction"]
  },
  floorPlan: "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=800&q=80",
  seller: {
    name: "Aryan Sharma",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80",
    title: "Premium Real Estate Agent",
    description: "Expert in high-end luxury properties in Hyderabad with over 12 years of experience. Specialist in Jubilee Hills and Banjara Hills regions.",
    stats: {
      sold: "450+",
      experience: "12 Years"
    }
  }
};

const PropertyDetails = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Dynamic Glassmorphism Blobs */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-purple-400/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[550px] h-[550px] bg-indigo-400/10 rounded-full blur-[110px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[40%] left-[10%] w-[300px] h-[300px] bg-pink-400/5 rounded-full blur-[80px] animate-bounce" style={{ animationDuration: '10s' }} />
      </div>

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Property Details */}
          <div className="lg:w-2/3 flex flex-col gap-8">
            {/* Main Image */}
            <div className="relative w-full rounded-md overflow-hidden aspect-[16/9] shadow-md border border-gray-100">
              <img alt={PROPERTY_DATA.title} className="w-full h-full object-cover" src={PROPERTY_DATA.mainImage}/>
              {PROPERTY_DATA.isFeatured && (
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-4 py-1.5 bg-orange-600 text-white text-sm font-bold rounded-md shadow-sm">Featured</span>
                </div>
              )}
            </div>

            <OverviewCard data={{
              title: PROPERTY_DATA.title,
              price: PROPERTY_DATA.price,
              location: PROPERTY_DATA.location.city,
              listingType: PROPERTY_DATA.listingType,
              specs: PROPERTY_DATA.specs,
              type: PROPERTY_DATA.type
            }} />
            <DescriptionCard text={PROPERTY_DATA.description} />
            <PropertyGallery images={PROPERTY_DATA.gallery} />
            <LocationCard location={PROPERTY_DATA.location} />
            <AmenitiesCard items={PROPERTY_DATA.amenities} />
            <ReviewsCard data={PROPERTY_DATA.reviews} />
            <FloorPlanCard image={PROPERTY_DATA.floorPlan} />
          </div>

          {/* Right Column: Contact & Seller (Sticky) */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            <InquireNowCard />
            <SellerCard seller={PROPERTY_DATA.seller} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default PropertyDetails;
