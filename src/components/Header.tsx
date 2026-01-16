import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { 
  Menu, 
  X, 
  Phone, 
  MessageCircle, 
  Facebook, 
  Instagram, 
  Linkedin,
  Globe
} from "lucide-react";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const phoneNumber = "+91 89550 92126";
  const cleanPhone = phoneNumber.replace(/\D/g, "");

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-6 py-3 text-sm font-bold uppercase tracking-wide transition-all duration-300 ${
      isActive 
        ? "bg-[#00c569] text-white shadow-md" 
        : "text-gray-800 hover:text-[#00c569] hover:bg-gray-50"
    }`;

  const mainNavItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Processing", path: "/processing" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="w-full">
      {/* --- TOP STRIP (Language & Socials) --- */}
      <div className="bg-white border-b border-gray-100 py-2 px-4 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2 border border-gray-200 px-3 py-1.5 rounded text-xs text-gray-600 cursor-pointer hover:bg-gray-50 transition-colors">
          <Globe className="h-3.5 w-3.5" />
          <span>Select Language ▼</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-[#00c569] font-bold text-sm mr-4">
            <Phone className="h-4 w-4" />
            <a href={`tel:${cleanPhone}`} className="hover:underline">{phoneNumber}</a>
          </div>
          <div className="flex gap-4">
            <Facebook className="h-5 w-5 text-blue-800 cursor-pointer hover:scale-110 transition-transform" />
            <Instagram className="h-5 w-5 text-pink-600 cursor-pointer hover:scale-110 transition-transform" />
            <Linkedin className="h-5 w-5 text-blue-600 cursor-pointer hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo Section */}
            <Link to="/" className="flex items-center gap-4 group">
              <div className="h-14 w-14 bg-[#00c569] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:rotate-12 transition-transform duration-300">
                IR
              </div>
              <div className="flex flex-col">
                <h1 className="text-2xl md:text-3xl font-serif font-black text-[#333] leading-tight">
                  THE INDIAN ROOTS™
                </h1>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mt-1">
                  exporters, importers & stockist
                </p>
              </div>
            </Link>

            {/* Desktop Menu - 5 Main Links */}
            <div className="hidden lg:flex items-center gap-1">
              {mainNavItems.map((item) => (
                <NavLink 
                  key={item.name}
                  to={item.path} 
                  className={navLinkClass}
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="lg:hidden p-2 text-[#00c569] hover:bg-gray-100 rounded-md transition-colors"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>

          {/* Mobile Navigation Drawer */}
          {isOpen && (
            <div className="lg:hidden border-t border-gray-100 bg-white pb-6 animate-in fade-in slide-in-from-top-4">
              <div className="flex flex-col mt-2">
                {mainNavItems.map((item) => (
                  <NavLink 
                    key={item.name}
                    to={item.path} 
                    className="px-6 py-4 font-bold text-lg border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </NavLink>
                ))}
                
                <div className="p-6 space-y-4 mt-4">
                  <a 
                    href={`tel:${cleanPhone}`} 
                    className="flex items-center justify-center gap-3 bg-[#00c569] text-white py-4 rounded-xl font-bold shadow-lg shadow-green-100 hover:bg-green-600 transition-colors"
                  >
                    <Phone className="h-5 w-5" /> {phoneNumber}
                  </a>
                  <a 
                    href={`https://wa.me/${cleanPhone}`} 
                    className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 rounded-xl font-bold hover:bg-green-500 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" /> WhatsApp Inquiry
                  </a>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>
    </div>
  );
};

export default Header;