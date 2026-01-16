import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Instagram,
  Facebook,
  Linkedin,
  X,
  ChevronRight,
  Heart
} from "lucide-react";

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const phoneNumber = "+91 89550 92126";
  const cleanPhone = phoneNumber.replace(/\D/g, "");

  const productCategories = [
    "Herbs", "Spices", "Oil Seeds", "Dried Flowers", 
    "Natural Gums", "Herbal Powders", "Seasonings", "Herbal Extracts"
  ];

  return (
    <footer className="bg-[#f9f9f9] text-gray-800 border-t-2 border-[#00c569]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Identity */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-[#333]">THE INDIAN ROOTS™</span>
              <span className="text-[10px] uppercase tracking-widest text-[#00c569] font-bold">
                exporters, importers & stockist
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed text-sm">
              Connecting the world to the authentic essence of Indian nature. 
              We specialize in premium quality herbs, spices, and botanical extracts 
              sourced directly from the heart of India.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white p-2 rounded-full shadow-sm hover:text-blue-600 transition-colors border border-gray-100">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white p-2 rounded-full shadow-sm hover:text-pink-600 transition-colors border border-gray-100">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-white p-2 rounded-full shadow-sm hover:text-blue-800 transition-colors border border-gray-100">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b-2 border-[#00c569] w-fit">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About Us", "Processing Unit", "Quality Standards", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-gray-600 hover:text-[#00c569] flex items-center gap-2 group transition-all">
                    <ChevronRight className="h-4 w-4 text-[#00c569] group-hover:translate-x-1 transition-transform" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b-2 border-[#00c569] w-fit">Our Products</h3>
            <div className="grid grid-cols-1 gap-3">
              {productCategories.map((item) => (
                <Link key={item} to="#" className="text-gray-600 hover:text-[#00c569] text-sm flex items-center gap-2">
                  <div className="h-1 w-1 bg-[#00c569] rounded-full"></div>
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h3 className="text-lg font-bold mb-6 border-b-2 border-[#00c569] w-fit">Get In Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#00c569] mt-1 shrink-0" />
                <p className="text-sm text-gray-600">
                  Registered Office: <br />
                  Mathura, Uttar Pradesh, <br />
                  India - 281001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#00c569] shrink-0" />
                <a href={`tel:${cleanPhone}`} className="text-sm font-bold hover:text-[#00c569]">
                  {phoneNumber}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#00c569] shrink-0" />
                <a href="mailto:info@theindianroots.com" className="text-sm hover:text-[#00c569]">
                  info@theindianroots.com
                </a>
              </div>
              <div className="pt-4">
                <a 
                  href={`https://wa.me/${cleanPhone}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-md font-bold text-sm shadow-md hover:bg-[#128C7E] transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© {year} <span className="font-bold text-gray-800">THE INDIAN ROOTS™</span>. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/privacy" className="hover:text-[#00c569]">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-[#00c569]">Terms of Service</Link>
            </div>
            <p className="flex items-center gap-1">
              Made with <Heart className="h-3 w-3 text-red-500 fill-current" /> in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;