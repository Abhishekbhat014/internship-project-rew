import { useState, useMemo } from "react";
import { SlidersHorizontal, X, Search, ChevronDown } from "lucide-react";
import PropertyCard from "../../components/HomePage/PropertyCard";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuCheckboxItem,
  DropdownMenuSeparator,
} from "../../components/ui/dropdown-menu";

// ─── Static dataset ───────────────────────────────────────────────────────────
const ALL_PROPERTIES = [
  {
    id: "1", title: "Cozy 2BHK Apartment for Rent", price: 35, priceLabel: "₹35L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8P_ntSTOb54R7wsSylI-85agqlbn9sdjPA19tV4PYR2p3VStEUF7vbFbcW_VaYZyVk1jQGEWvHGW151PS-EruMfojZdJJIazrHoLsp5KVNlKnM_Opfk0JgBmenvI5n56-z6h3wPPm18TtccABZRb5FyZliZzQoIMYgPeUyNzguA3qMXm8JsNYB3fg-FkJZzLh1kAc-ZCJ2Jnd66A3eLUK8Z0CDrUKDSw6PeYjggSykUeQt1McXOBEY7yikl4twwJ1oJiYKfa1168",
    beds: 2, baths: 2, area: "1200 sq ft", city: "Pune", location: "Hinjewadi, Pune",
    type: "Apartment", listingType: "For Rent", amenities: ["Parking", "Gym", "Security"],
    description: "Well-maintained apartment in a quiet residential society with modern amenities, ample parking, and easy access to IT parks.",
    tags: ["For Rent"],
  },
  {
    id: "2", title: "Premium Residential Plot in Hinjewadi", price: 65, priceLabel: "₹65L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOlZMsxTow0lkoBsMJrU4CjW-dLGjZC27q4vME-KdtClm4PlR1LYkTJcGsI148fqmOxfGud7suNcJDoKuJiExjWrLD-Y4adVrh_gkHsjQ03tzzvy0NFbxQmi3KZ-iTDbQHcZxHO2506dhcMoPpcqjwD6MycITY8I6DjA7-57PqN1GPVseiWbPgGRNIiaK2IfCFm19Newp2_ZDTimIveeCX7FARdiCMYNjtvSxQDECPwS7XrG5ItVrds_HAQrgznPA8P8I0Nt2sLsg",
    beds: null, baths: null, area: "2400 sq ft", city: "Pune", location: "Hinjewadi, Pune",
    type: "Plot", listingType: "For Sell", amenities: ["Security"],
    description: "NA-approved residential plot in a fast-developing zone with clear titles and direct road access. Ideal for investment.",
    tags: ["For Sell"],
  },
  {
    id: "3", title: "Spacious 3BHK Independent Villa", price: 45, priceLabel: "₹45L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx1aGsDONtaWY5m2V3pd8twvS0BU4IzP0Jp7ymDrZGWf1etXaASibanoxSRs2ME04ez52Jn1ERuDUYgGpCv_4acocah-ls5x7tSl1Vgo8Ce26_qR6Wza4Z0Sktfwg8bfeOgz4yMTb149HeXJ8sDmUTHSeC4-_GHcTb0pUX9NcuXqAU1vfDNgp7xi6-Gm34kVutj0HMUb8fLtPokRr9EnIDMXKHDiWL111g1rx3WUjlsvFnjgWIdYHmvjAG0PI7FaGAghBIkZxqF9E",
    beds: 3, baths: 3, area: "2000 sq ft", city: "Mumbai", location: "Thane, Mumbai",
    type: "Villa", listingType: "For Rent", amenities: ["Garden", "Parking", "Security", "Power Backup"],
    description: "Independent villa with a private garden, covered parking, and excellent ventilation. Ideal for families seeking space and privacy.",
    tags: ["For Rent"],
  },
  {
    id: "4", title: "Luxurious 4BHK Villa with Sea View", price: 450, priceLabel: "₹450L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmMMi0QNp77Gd4s7Drx_5R2M-Q2hu5LThySL1zj4hhdasna5EZ_xHCkGT38Xv9dJZE8sls7pu0xfILPfNNBcHWgZ6z2Q4ij_yZVeRxZoYwzlzcEs7KAx_zNs_HgEEamJGtqsHIZQl4dUggNhGcws7QYaaAHSIwJMYO32YpRWN4X-pHELnBVu18RMQNiwOv13DWiWVxEH4SkjtWxDtl4pGNSjZCNCt218kZ_IYp8fMzHKy3XEl4jjvRqv9twWWL5No6Qn5W_wqYgqM",
    beds: 4, baths: 5, area: "3500 sq ft", city: "Mumbai", location: "Worli, Mumbai",
    type: "Villa", listingType: "For Sell", amenities: ["Swimming Pool", "Gym", "Parking", "Security", "Elevator", "Club House"],
    description: "Stunning sea-facing villa with private pool, modular kitchen, and panoramic ocean views in a gated community with 24/7 security.",
    tags: ["For Sell", "Featured"],
  },
  {
    id: "5", title: "Premium 3BHK Apartment in Whitefield", price: 125, priceLabel: "₹125L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBycvgCITpvJGveo_SRI8kyEO_q1fyYgv6-uX505UPQ3eWj5BrDrcgv7d_FVwGi-kBQ2Nuncap7e_g1v_flXIEs3dclTMGUbRjxwmbhGaELfkzDPwRfOIciKcccIipXRe21Y_aaf9T4B2Dcfbce8Y6fyAGu2vS98iz6hP8stUKexWlx-s_FHi3hgrVg6HY3Tr1jdmaOYcq_G7gFUS1mMswhGxSdUor1keLvAWmKhEjtXyZpy6Q-Bcjp5W-YWe8oMZK8ICBrGairYIA",
    beds: 3, baths: 3, area: "1850 sq ft", city: "Bangalore", location: "Whitefield, Bangalore",
    type: "Apartment", listingType: "For Sell", amenities: ["Gym", "Parking", "Security", "Elevator", "Club House", "Play Area"],
    description: "Spacious apartment in the heart of Whitefield with modern interiors, clubhouse access, and excellent connectivity to IT hubs.",
    tags: ["For Sell", "Featured"],
  },
  {
    id: "6", title: "Retail Shop in High Street Mall", price: 150, priceLabel: "₹150L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAebfHRdmGM3lQqjH_4R1mg1FKPe9cFmpjBhwy7-Dsbt-yDsnDlHd0U83CTcTBHajWuPxB0WHXc39aa3Nl0uB2Ulz8k_xJt5S1f7M3aF9DWUf4sldwaiB5yALMrB394m0-b483pPjTU1ivp6EoGd-SRsbe7cXLgWBLv7TlcBdu35ly9320zR5dDSkMB5b3jj5RyERqNTexOztXorBEMPSghT8M9RCaZTQ00EywoLkjwQn1EKBwpAddX-EszeOpIBHJ2Lc9Hmq-yJlE",
    beds: null, baths: 1, area: "800 sq ft", city: "Mumbai", location: "Andheri, Mumbai",
    type: "Commercial", listingType: "For Sell", amenities: ["Parking", "Security", "Elevator", "Power Backup"],
    description: "Prime retail space in a high-footfall mall with excellent visibility, dedicated parking, and 24/7 power backup.",
    tags: ["For Sell"],
  },
  {
    id: "7", title: "Prime Commercial Office Space", price: 85, priceLabel: "₹85L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4WGDxg5qBtWnIbnlrfNKMaABGKZeMbQCZD0D9w_UT4-T2SgzVXv_Nihs9oBltbGBFOnz5ae7nXa9rKpVA2pertd-CPDP1_gBvrMDVBjtssZiXzu8Ux820bTd5zKn1gMnxNkN1h5J50cbTTOzbMkFTmIpxBkPeSkd96sbTfzYrlR9BRCpn-4FASxmfvqIHX9NyN5jMeTusdei3ID_Mpzahk85s0QtXYFNXpgeguHaDdY_I00QA2Nn85OX7-Fjrwu2yYYcSIqEvQhs",
    beds: null, baths: 2, area: "2200 sq ft", city: "Bangalore", location: "MG Road, Bangalore",
    type: "Commercial", listingType: "For Sell", amenities: ["Parking", "Security", "Elevator", "Gym", "Power Backup"],
    description: "Grade-A office space in a premium business district with modern interiors, server room, and dedicated parking bays.",
    tags: ["For Sell"],
  },
  {
    id: "8", title: "Ultra Luxury 4BHK Penthouse with Terrace", price: 280, priceLabel: "₹280L",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM_yIrW8lP3amIuzPDaPmKtfqny-3gSpV86yOMXNx7sipSzLqXs65SI1uI3KP3foAPPz6pJCRdACAuIS9NkYzgbUVwt1WBixEWKnHPBD7l5yI7fBxGgyrf8zood_Cv7NZu_-OtuOFp3DOgqjFYGSiNVEmq0o51I3EO-Y97zJPQoMS55-NlieJ3ssvNQu5_eAmCqYIOgdOoPP75OdEsiS4ifYbG8HB9jW3C5p5332rfRvYQP9OjkduJ8RwPHm2qmpqEHuRVOmYG3Ls",
    beds: 4, baths: 4, area: "4200 sq ft", city: "Pune", location: "Koregaon Park, Pune",
    type: "Apartment", listingType: "For Sell", amenities: ["Swimming Pool", "Gym", "Parking", "Security", "Elevator", "Club House", "Power Backup"],
    description: "Exclusive rooftop penthouse with a private terrace, infinity jacuzzi, and city skyline views. Fully furnished with premium European fittings.",
    tags: ["For Sell", "Featured"],
  },
];

const AMENITIES_LIST = [
  "Swimming Pool", "Gym", "Parking", "Garden",
  "Security", "Power Backup", "Elevator", "Club House", "Play Area", "Park",
];

const DEFAULT_FILTERS = {
  search: "", maxPrice: 500, city: "All", beds: "Any",
  type: "All", listingType: "All", amenities: [],
};

// ─── Reusable Select Trigger ──────────────────────────────────────────────────
const SelectTrigger = ({ label }) => (
  <button className="w-full flex items-center justify-between border border-gray-200 rounded-md py-2 px-3 text-sm text-gray-700 bg-white hover:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue transition-colors">
    <span>{label}</span>
    <ChevronDown className="w-3.5 h-3.5 text-gray-400 ml-2 shrink-0" />
  </button>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const Properties = () => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const set = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  const toggleAmenity = (amenity) =>
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const activeFilterCount = [
    filters.search !== "",
    filters.maxPrice < 500,
    filters.city !== "All",
    filters.beds !== "Any",
    filters.type !== "All",
    filters.listingType !== "All",
    filters.amenities.length > 0,
  ].filter(Boolean).length;

  const filtered = useMemo(() =>
    ALL_PROPERTIES.filter((p) => {
      if (filters.search &&
        !p.title.toLowerCase().includes(filters.search.toLowerCase()) &&
        !p.location.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.city !== "All" && p.city !== filters.city) return false;
      if (filters.beds !== "Any") {
        if (filters.beds === "4+") { if (!p.beds || p.beds < 4) return false; }
        else { if (p.beds !== Number(filters.beds)) return false; }
      }
      if (filters.type !== "All" && p.type !== filters.type) return false;
      if (filters.listingType !== "All" && p.listingType !== filters.listingType) return false;
      if (filters.amenities.length > 0 &&
        !filters.amenities.every((a) => p.amenities.includes(a))) return false;
      return true;
    }), [filters]);

  const Sidebar = () => (
    <aside className="w-full md:w-72 flex-shrink-0 bg-white border border-gray-100 rounded-md p-6 self-start shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-brand-blue" />
          Filters
          {activeFilterCount > 0 && (
            <span className="text-xs bg-brand-blue text-white rounded-md px-1.5 py-0.5">
              {activeFilterCount}
            </span>
          )}
        </h2>
        {activeFilterCount > 0 && (
          <button onClick={clearFilters} className="text-xs text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors">
            <X className="w-3 h-3" /> Clear all
          </button>
        )}
      </div>

      {/* Search */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Search</label>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          <input
            type="text" placeholder="Title or location…"
            value={filters.search} onChange={(e) => set("search", e.target.value)}
            className="w-full border border-gray-200 rounded-md py-2 pl-8 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue focus:border-brand-blue"
          />
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Max Price — <span className="text-brand-blue">₹{filters.maxPrice}L</span>
        </label>
        <input type="range" min="0" max="500" step="5"
          value={filters.maxPrice} onChange={(e) => set("maxPrice", Number(e.target.value))}
          className="w-full accent-brand-blue"
        />
        <div className="flex justify-between text-[11px] text-gray-400 mt-1">
          <span>₹0L</span><span>₹500L</span>
        </div>
      </div>

      {/* City */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">City</label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SelectTrigger label={filters.city === "All" ? "All Cities" : filters.city} />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64">
            <DropdownMenuRadioGroup value={filters.city} onValueChange={(v) => set("city", v)}>
              {["All", "Mumbai", "Pune", "Bangalore"].map((city) => (
                <DropdownMenuRadioItem key={city} value={city}>
                  {city === "All" ? "All Cities" : city}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Bedrooms */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Bedrooms</label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SelectTrigger label={filters.beds === "Any" ? "Any" : `${filters.beds} BHK`} />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64">
            <DropdownMenuRadioGroup value={filters.beds} onValueChange={(v) => set("beds", v)}>
              {[["Any", "Any"], ["1", "1 BHK"], ["2", "2 BHK"], ["3", "3 BHK"], ["4+", "4+ BHK"]].map(([val, label]) => (
                <DropdownMenuRadioItem key={val} value={val}>{label}</DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Property Type */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Property Type</label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SelectTrigger label={filters.type === "All" ? "All Types" : filters.type} />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64">
            <DropdownMenuRadioGroup value={filters.type} onValueChange={(v) => set("type", v)}>
              {["All", "Apartment", "Villa", "Commercial", "Plot"].map((t) => (
                <DropdownMenuRadioItem key={t} value={t}>
                  {t === "All" ? "All Types" : t}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Listing Type */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Listing Type</label>
        <div className="flex rounded-md overflow-hidden border border-gray-200">
          {["All", "For Sell", "For Rent"].map((opt) => (
            <button key={opt} onClick={() => set("listingType", opt)}
              className={`flex-1 py-1.5 text-xs font-medium transition-colors ${
                filters.listingType === opt ? "bg-brand-blue text-white" : "bg-white text-gray-500 hover:bg-gray-50"
              }`}>
              {opt === "All" ? "All" : opt.replace("For ", "")}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Amenities
          {filters.amenities.length > 0 && (
            <span className="ml-1.5 text-brand-blue">({filters.amenities.length})</span>
          )}
        </label>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SelectTrigger label={filters.amenities.length === 0 ? "Select amenities…" : `${filters.amenities.length} selected`} />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-64">
            {AMENITIES_LIST.map((amenity, i) => (
              <div key={amenity}>
                <DropdownMenuCheckboxItem
                  checked={filters.amenities.includes(amenity)}
                  onCheckedChange={() => toggleAmenity(amenity)}
                >
                  {amenity}
                </DropdownMenuCheckboxItem>
                {i < AMENITIES_LIST.length - 1 && <DropdownMenuSeparator />}
              </div>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Selected tags */}
        {filters.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {filters.amenities.map((a) => (
              <span key={a} className="inline-flex items-center gap-1 text-[11px] bg-blue-50 text-brand-blue rounded-md px-2 py-0.5">
                {a}
                <button onClick={() => toggleAmenity(a)} className="hover:text-red-500 transition-colors">
                  <X className="w-2.5 h-2.5" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
            </p>
          </div>
          <button onClick={() => setSidebarOpen((o) => !o)}
            className="md:hidden inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-md text-sm text-gray-600 bg-white shadow-sm">
            <SlidersHorizontal className="w-4 h-4" />
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className={`${sidebarOpen ? "block" : "hidden"} md:block w-full md:w-auto`}>
            <Sidebar />
          </div>

          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-5xl mb-4">🏠</div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">No properties found</h3>
                <p className="text-sm text-gray-400 mb-5">Try adjusting your filters to see more results.</p>
                <button onClick={clearFilters}
                  className="px-5 py-2 bg-brand-blue text-white text-sm rounded-md hover:bg-blue-800 transition-colors">
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((p) => (
                  <PropertyCard key={p.id} propertyId={p.id} title={p.title} price={p.priceLabel}
                    image={p.image} beds={p.beds} baths={p.baths} area={p.area}
                    location={p.location} description={p.description} tags={p.tags} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Properties;
