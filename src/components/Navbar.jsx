import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, MenuIcon } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-sm border-b border-gray-100 shadow-sm px-6 py-4 flex justify-between gap-4 items-center">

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
            <i className="absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/4 place-items-center transition-all duration-500 bg-primary-foreground/15 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95 text-black-500  bg-slate-100 ">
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
    </nav>
  );
};

export default Navbar;
