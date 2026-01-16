import React from "react";
import { 
  CheckCircle, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Download, 
  Award, 
  ChevronRight 
} from "lucide-react";

const AboutUs: React.FC = () => {
  const coreValues = [
    { title: "Premium Quality", desc: "JKH ensure premium quality Merchandise at every stage." },
    { title: "Prompt Delivery", desc: "We assure timely delivery across all 16+ countries." },
    { title: "Integrity", desc: "Built on Trust, Fairness, and Professionalism." }
  ];

  return (
    <div className="bg-white">
      {/* --- HERO SECTION --- */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-[#00c569] font-bold uppercase tracking-widest text-sm mb-4">Welcome to The Indian Roots</h2>
          <h1 className="text-4xl md:text-5xl font-serif font-black text-gray-900 mb-6">
            A Legacy of <span className="text-[#00c569]">30 Years</span> in Purity
          </h1>
          <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
            The spirit of perseverance has served us well. We bring you nature's finest ingredients 
            processed with precision and delivered with global standards.
          </p>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Expertise</h3>
              <p className="text-gray-600 leading-relaxed">
                All items are available in natural form and different grades—<strong>Whole, Tea Cut size, Fine Cut, Coarse Cut, or Powder form</strong>—customized exactly as per buyer specifications. 
                Our commitment reaches more than <strong>16 countries</strong> including Japan, China, USA, EEC, and Gulf markets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-4 border-[#00c569] pl-4">
                <h4 className="font-bold text-gray-800">Mission</h4>
                <p className="text-sm text-gray-500">Achieving Total Quality and Exceptional Service in every aspect.</p>
              </div>
              <div className="border-l-4 border-[#00c569] pl-4">
                <h4 className="font-bold text-gray-800">Vision</h4>
                <p className="text-sm text-gray-500">Continuous improvement and global leadership in botanical exports.</p>
              </div>
            </div>

            <button className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-lg font-bold hover:bg-[#00c569] transition-all shadow-lg">
              <Download className="h-5 w-5" />
              Download Company Catalogue
            </button>
          </div>

          {/* Right: Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#f0fff7] p-8 rounded-2xl border border-[#dcfce7]">
              <Globe className="h-10 w-10 text-[#00c569] mb-4" />
              <h4 className="font-bold text-xl mb-2">Global Reach</h4>
              <p className="text-sm text-gray-600">Exporting to 16+ countries with quality-conscious standards.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl shadow-gray-100">
              <ShieldCheck className="h-10 w-10 text-[#00c569] mb-4" />
              <h4 className="font-bold text-xl mb-2">Pure Quality</h4>
              <p className="text-sm text-gray-600">In-house monitoring at every stage for 100% purity.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl shadow-gray-100">
              <Zap className="h-10 w-10 text-[#00c569] mb-4" />
              <h4 className="font-bold text-xl mb-2">Value Addition</h4>
              <p className="text-sm text-gray-600">Size reduction of roots & leaves as per industry demand.</p>
            </div>
            <div className="bg-[#f0fff7] p-8 rounded-2xl border border-[#dcfce7]">
              <Award className="h-10 w-10 text-[#00c569] mb-4" />
              <h4 className="font-bold text-xl mb-2">30+ Years</h4>
              <p className="text-sm text-gray-600">Decades of experience in medicinal herbs & spices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- GROUP OF COMPANIES & EVENTS --- */}
      <section className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Group */}
            <div className="bg-gray-800 p-8 rounded-xl">
              <h3 className="text-xl font-bold mb-4 text-[#00c569]">Group of Companies</h3>
              <p className="text-gray-300 text-sm mb-4">
                <strong>JKI - Jairamdas Khushiram Impex:</strong> Importers of Medicinal Herbs, Botanicals, Spices, and Dry Fruits.
              </p>
              <a href="http://www.jkiherbs.com" target="_blank" className="text-[#00c569] flex items-center gap-2 text-sm font-bold">
                Visit www.jkiherbs.com <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            {/* News */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[#00c569]">News & Global Events</h3>
              <div className="flex gap-4 items-start border-b border-gray-700 pb-4">
                <div className="bg-[#00c569] text-black font-bold p-2 text-center rounded min-w-[60px]">
                  NOV <br /> 06
                </div>
                <div>
                  <h4 className="font-bold">Gulfood Manufacturing, Dubai</h4>
                  <p className="text-sm text-gray-400">Showcasing our premium botanical range in Middle East.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-[#00c569] text-black font-bold p-2 text-center rounded min-w-[60px]">
                  EXPO <br /> 2024
                </div>
                <div>
                  <h4 className="font-bold">Hi & Ni Europe</h4>
                  <p className="text-sm text-gray-400">Networking with quality-conscious European markets.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;