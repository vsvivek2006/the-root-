import React from "react";
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Skype, 
  Clock,
  Send,
  Building2,
  Factory
} from "lucide-react";

const ContactUs: React.FC = () => {
  const phoneNumber = "+91 89550 92126";
  const cleanPhone = phoneNumber.replace(/\D/g, "");

  return (
    <div className="bg-white">
      {/* --- HERO SECTION --- */}
      <section className="bg-[#00c569] py-16 px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-serif font-black mb-4">Contact Us</h1>
        <p className="text-lg opacity-90 max-w-2xl mx-auto font-medium">
          We love to discuss your ideas. Reach out to the experts at THE INDIAN ROOTS™ for premium botanical solutions.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* LEFT: Contact Info Cards */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* JAIPUR OFFICE - PRIMARY */}
            <div className="bg-[#f0fff7] border-l-8 border-[#00c569] p-8 rounded-xl shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="h-8 w-8 text-[#00c569]" />
                <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tight">Jaipur Head Office</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Main Industrial Hub, Jaipur, Rajasthan (India) <br />
                <span className="text-sm font-bold text-[#00c569]">Primary Export Division</span>
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-[#00c569]" />
                  <a href={`tel:${cleanPhone}`} className="font-bold text-gray-900">{phoneNumber}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-[#00c569]" />
                  <a href="mailto:info@theindianroots.com" className="font-medium text-gray-700">info@theindianroots.com</a>
                </div>
              </div>
            </div>

            {/* OTHER LOCATIONS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Factory Address */}
              <div className="border border-gray-100 p-6 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3 text-[#00c569]">
                  <Factory className="h-5 w-5" />
                  <h3 className="font-bold uppercase text-sm">Factory Address</h3>
                </div>
                <p className="text-sm text-gray-600">A-75, M.I.D.C., T.T.C. Industrial Area, Khairne, Navi Mumbai - 400710</p>
              </div>

              {/* Management Info */}
              <div className="border border-gray-100 p-6 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-3 text-[#00c569]">
                  <Building2 className="h-5 w-5" />
                  <h3 className="font-bold uppercase text-sm">Management</h3>
                </div>
                <p className="text-sm font-bold text-gray-800">Mr. Sahil Goel / Mr. Anil Goel</p>
                <p className="text-xs text-gray-500">Managing Partners</p>
              </div>
            </div>

            {/* GLOBAL MESSAGING APPS */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="font-bold text-gray-800 mb-6 uppercase text-center tracking-widest">Global Connectivity</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <p className="text-[#00c569] font-black text-xs mb-1">WeChat / Kakao</p>
                  <p className="text-[10px] text-gray-600">+91-9167233526</p>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <p className="text-[#00c569] font-black text-xs mb-1">Skype ID</p>
                  <p className="text-[10px] text-gray-600">jkhanil1, jkhexports</p>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <p className="text-[#00c569] font-black text-xs mb-1">WhatsApp</p>
                  <p className="text-[10px] text-gray-600">{phoneNumber}</p>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <p className="text-[#00c569] font-black text-xs mb-1">Viber</p>
                  <p className="text-[10px] text-gray-600">Sahil Goel</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00c569] opacity-5 -mr-12 -mt-12 rounded-full"></div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h3>
            <form className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Your Name</label>
                <input type="text" className="w-full border-b-2 border-gray-100 focus:border-[#00c569] outline-none py-2 transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Email Address</label>
                <input type="email" className="w-full border-b-2 border-gray-100 focus:border-[#00c569] outline-none py-2 transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Subject</label>
                <input type="text" className="w-full border-b-2 border-gray-100 focus:border-[#00c569] outline-none py-2 transition-colors" placeholder="Inquiry about Spices" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-gray-400">Message</label>
                <textarea rows={4} className="w-full border-b-2 border-gray-100 focus:border-[#00c569] outline-none py-2 transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-[#00c569] text-white font-black py-4 rounded-xl shadow-lg shadow-green-100 flex items-center justify-center gap-2 hover:bg-black transition-all group">
                SEND MESSAGE
                <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default ContactUs;