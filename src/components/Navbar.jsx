import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <svg className="w-8 h-8 text-brand-blue" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 10v11h6v-6h4v6h6V10l-8-7-8 7z"></path>
        </svg>
        <span className="text-xl font-bold tracking-tight text-gray-900">ManishPropertyConsultant</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 font-medium text-gray-600 text-sm">
        <Link className="hover:text-brand-blue text-brand-blue" to="/">Home</Link>
        <Link className="hover:text-brand-blue" to="/properties">Properties</Link>
        <Link className="hover:text-brand-blue" to="/about">About</Link>
        <Link className="hover:text-brand-blue" to="/contact">Contact</Link>
      </div>
      
      <div className="hidden md:flex items-center gap-4 text-sm font-medium">
        <button className="text-gray-600 hover:text-brand-blue border border-gray-200 px-4 py-2 rounded-md transition-colors">
          Sign In
        </button>
        <Link className="bg-brand-blue text-white px-5 py-2 rounded-md hover:bg-blue-800 transition-colors" to="/post-property">
          List Property
        </Link>
      </div>
      
      <button className="md:hidden text-gray-600">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
        </svg>
      </button>
    </nav>
  );
};

export default Navbar;
