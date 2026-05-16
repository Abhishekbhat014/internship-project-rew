import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft, MenuIcon, Info, FileText, Sparkles, PhoneCall, Image, MapPin, Layers, User, Star } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const location = useLocation();
  const isPropertyDetails = location.pathname.startsWith('/property/');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!isPropertyDetails) return;

    const sections = ['section-overview', 'section-gallery', 'section-location', 'section-description', 'section-amenities', 'section-reviews', 'section-floorplan', 'section-seller', 'section-contact'];
    const observerOptions = {
      root: null,
      rootMargin: '-130px 0px -70% 0px',
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          const tabValue = sectionId.replace('section-', '');
          setActiveTab(tabValue);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [isPropertyDetails]);

  return (
    <nav className={`sticky top-0 z-50 bg-white/85 backdrop-blur-sm transition-all flex flex-col ${!isPropertyDetails ? 'border-b border-gray-100 shadow-sm' : 'border-b border-gray-100 shadow-sm'}`}>
      <div className="w-full px-6 py-4 flex justify-between gap-4 items-center">
        {/* Logo and Name Section */}
        <div className="flex items-center align-top justify-start gap-2">
          <Link to={`/`} className="flex items-center align-top justify-start gap-2 hover:text-brand-blue transition-colors duration-300 cursor-pointer">
            <img src="../src/assets/logo.png" alt="Logo" className="w-12 h-12 object-contain text-brand-blue rounded-md" />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              ManishPropertyConsultant
            </span>
          </Link>
        </div>

        {/* Navigation Links + Login Buttons together */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-8 font-medium text-gray-600 text-sm drop-shadow-sm">
            <Link
              className={`relative hover:text-brand-blue transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-6px] after:h-[2px] after:bg-brand-blue after:transition-all after:duration-300 ${location.pathname === "/" ? "text-brand-blue font-semibold after:w-full" : "after:w-0 hover:after:w-full"}`}
              to="/"
            >
              Home
            </Link>
            <Link
              className={`relative hover:text-brand-blue transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-6px] after:h-[2px] after:bg-brand-blue after:transition-all after:duration-300 ${location.pathname === "/properties" ? "text-brand-blue font-semibold after:w-full" : "after:w-0 hover:after:w-full"}`}
              to="/properties"
            >
              Properties
            </Link>
            <Link
              className={`relative hover:text-brand-blue transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-6px] after:h-[2px] after:bg-brand-blue after:transition-all after:duration-300 ${location.pathname === "/about" ? "text-brand-blue font-semibold after:w-full" : "after:w-0 hover:after:w-full"}`}
              to="/about"
            >
              About
            </Link>
            <Link
              className={`relative hover:text-brand-blue transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-[-6px] after:h-[2px] after:bg-brand-blue after:transition-all after:duration-300 ${location.pathname === "/contact" ? "text-brand-blue font-semibold after:w-full" : "after:w-0 hover:after:w-full"}`}
              to="/contact"
            >
              Contact
            </Link>
          </div>

          {/* Sign In & Post Property Buttons */}
          <div className="flex align-middle items-center gap-4 text-sm font-medium">
            <Button className=" group relative overflow-hidden bg-slate-100 drop-shadow-md" size="lg">
              <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
                Sign In
              </span>
              <i className="absolute right-1 top-1 bottom-1 rounded-md z-10 grid w-1/4 place-items-center transition-all duration-500 bg-primary-foreground/15 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95 text-black-500  bg-slate-100 ">
                <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
              </i>
            </Button>
            <Link
              className="uppercase bg-brand-blue text-white px-5 py-2 rounded-md hover:bg-blue-800 transition-colors hover:bg-brand-blue/90 "
              to="/sell-property"
            >
              Sell Property
            </Link>
          </div>
        </div>

        {/* Hamburger menu for mobile devices */}
        <button className="md:hidden text-gray-600">
          <MenuIcon />
        </button>
      </div>

      {/* Property Details Tabs */}
      {isPropertyDetails && (
        <div className="w-full">
          <hr className="h-px mx-10 bg-gray-200/60 border-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex items-center gap-6">
              <Link to="/properties" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-brand-blue transition-colors border-r border-gray-200 pr-6 ">
                <ChevronLeft className="w-4 h-4" />
                Back
              </Link>
              <TabsList variant="line" size="md" className="flex-1 justify-start border-b-0 pb-0 overflow-x-auto no-scrollbar">
                <TabsTrigger
                  value="overview"
                  onClick={() => document.getElementById('section-overview')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <Info className="w-4 h-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger
                  value="gallery"
                  onClick={() => document.getElementById('section-gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <Image className="w-4 h-4" />
                  Gallery
                </TabsTrigger>
                <TabsTrigger
                  value="location"
                  onClick={() => document.getElementById('section-location')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  Location
                </TabsTrigger>
                <TabsTrigger
                  value="description"
                  onClick={() => document.getElementById('section-description')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Description
                </TabsTrigger>
                <TabsTrigger
                  value="amenities"
                  onClick={() => document.getElementById('section-amenities')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Amenities
                </TabsTrigger>
                <TabsTrigger
                  value="reviews"
                  onClick={() => document.getElementById('section-reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <Star className="w-4 h-4" />
                  Reviews
                </TabsTrigger>
                <TabsTrigger
                  value="floorplan"
                  onClick={() => document.getElementById('section-floorplan')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <Layers className="w-4 h-4" />
                  Floor Plan
                </TabsTrigger>
                <TabsTrigger
                  value="seller"
                  onClick={() => document.getElementById('section-seller')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <User className="w-4 h-4" />
                  Seller
                </TabsTrigger>
                <TabsTrigger
                  value="contact"
                  onClick={() => document.getElementById('section-contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  Contact
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
