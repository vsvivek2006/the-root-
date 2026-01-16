import React from "react";
import { 
  ArrowRight, 
  Download, 
  ShieldCheck, 
  Globe, 
  Award, 
  ExternalLink 
} from "lucide-react";

const Home: React.FC = () => {
  // Certification logos placeholder
  const certifications = [
    "/cert1.png", "/cert2.png", "/cert3.png", "/cert4.png", "/cert5.png", "/cert6.png"
  ];

  const featuredProducts = [
    { title: "SPICES", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800", desc: "Premium grade whole and powdered spices sourced from across India." },
    { title: "HERBS", image: "https://images.unsplash.com/photo-1502332253367-361099f4d6c4?auto=format&fit=crop&q=80&w=800", desc: "Medicinal and culinary herbs processed in-house to maintain 100% purity." },
    { title: "OIL SEEDS", image: "https://images.unsplash.com/photo-1626202340504-41126300ec39?auto=format&fit=crop&q=80&w=800", desc: "High-quality oil seeds including flax, pumpkin, and quinoa seeds." }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* --- 1. HERO SLIDER SECTION --- */}
      <section className="relative h-[600px] w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1532186773960-85649e5cb71b?auto=format&fit=crop&q=80&w=1600" 
          alt="Premium Herbs" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl md:text-7xl font-serif font-black mb-6 animate-in fade-in slide-in-from-bottom-8">
              Purity in Every <span className="text-[#00c569]">Root</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Leading Exporters of Organic Herbs, Spices, and Botanical Extracts to 16+ Countries.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-[#00c569] hover:bg-white hover:text-black text-white px-10 py-4 rounded-full font-bold transition-all shadow-xl">
                Explore Products
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-black transition-all">
                Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. CERTIFICATIONS STRIP --- */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="bg-[#00c569] text-white px-6 py-2 font-bold rounded-sm text-sm tracking-widest uppercase">
              Certifications
            </div>
            <div className="flex flex-wrap justify-center items-center gap-10 opacity-70 grayscale hover:grayscale-0 transition-all">
               {/* Replace with your actual cert icons from the image */}
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/ISO_9001_Logo.png" className="h-12 w-auto" alt="ISO" />
               <img src="https://upload.wikimedia.org/wikipedia/en/2/23/USDA_Organic_seal.svg" className="h-14 w-auto" alt="USDA" />
               <img src="https://www.apeda.gov.in/apedawebsite/images/apeda_logo.png" className="h-12 w-auto" alt="APEDA" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Halal_logo.png" className="h-12 w-auto" alt="HALAL" />
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. ABOUT MINI SECTION --- */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <img 
              src="https://images.unsplash.com/photo-1598511757337-fe2ad87599ac?auto=format&fit=crop&q=80&w=800" 
              className="rounded-2xl shadow-2xl group-hover:scale-95 transition-transform duration-500"
              alt="Processing Facility"
            />
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-xl shadow-xl hidden md:block border border-gray-100">
               <p className="text-[#00c569] text-4xl font-black">30+</p>
               <p className="text-gray-500 font-bold text-sm uppercase">Years of Excellence</p>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-[#00c569] font-black tracking-widest text-sm uppercase">About The Indian Roots</h2>
            <h3 className="text-4xl font-serif font-bold text-gray-900 leading-tight">
              A Legacy of Quality, Trust & Perseverance
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              The spirit of perseverance has served us well in the last 30 years. All items are available in natural form, 
              processed to perfection (Whole / Tea Cut / Powder) as per your specifications. 
              Our commitment reaches the most quality-conscious markets like Japan, China, USA, and EEC.
            </p>
            <button className="flex items-center gap-2 text-gray-900 font-bold border-b-2 border-[#00c569] pb-1 hover:text-[#00c569] transition-colors">
              Read More About Our Journey <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* --- 4. FEATURED PRODUCTS (Grid style like image) --- */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-[#00c569] font-bold uppercase tracking-widest text-sm mb-2 text-left">Our Catalog</h2>
              <h3 className="text-4xl font-serif font-bold text-left">Featured Categories</h3>
            </div>
            <button className="hidden md:block bg-[#00c569] text-white px-6 py-2 rounded font-bold hover:bg-white hover:text-black transition-all">
              View All Products
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.title} className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-[#00c569] transition-all">
                <div className="h-64 overflow-hidden">
                  <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" alt={product.title} />
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-bold mb-3 text-[#00c569]">{product.title}</h4>
                  <p className="text-gray-400 text-sm mb-6 leading-relaxed">{product.desc}</p>
                  <button className="text-white font-bold flex items-center gap-2 group-hover:text-[#00c569]">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 5. NEWS & CATALOGUE --- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Catalog Card */}
            <div className="bg-[#f0fff7] p-12 rounded-3xl border border-[#dcfce7] flex items-center gap-8 relative overflow-hidden">
               <div className="space-y-4 relative z-10">
                 <h4 className="text-3xl font-bold text-gray-900">Want to see our <br /><span className="text-[#00c569]">Full Range?</span></h4>
                 <p className="text-gray-600">Download our comprehensive company catalogue for 2024-25.</p>
                 <button className="bg-black text-white px-8 py-3 rounded-lg flex items-center gap-2 font-bold hover:bg-[#00c569] transition-all">
                   <Download className="h-5 w-5" /> Download Catalogue
                 </button>
               </div>
               <div className="hidden md:block">
                  <img src="https://cdn-icons-png.flaticon.com/512/337/337946.png" className="h-32 w-32 opacity-20" alt="pdf" />
               </div>
            </div>

            {/* News Section */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold border-b-2 border-gray-100 pb-4">Latest News & Events</h3>
              <div className="space-y-6">
                <div className="flex gap-6 group cursor-pointer">
                   <div className="bg-gray-100 p-4 rounded-xl text-center min-w-[80px] group-hover:bg-[#00c569] group-hover:text-white transition-colors">
                      <p className="text-xs font-bold uppercase">Nov</p>
                      <p className="text-2xl font-black">06</p>
                   </div>
                   <div>
                      <h5 className="font-bold text-gray-900 text-lg">Gulfood Manufacturing Dubai</h5>
                      <p className="text-gray-500 text-sm">Join us in Dubai to explore the latest trends in herb processing.</p>
                   </div>
                </div>
                <div className="flex gap-6 group cursor-pointer">
                   <div className="bg-gray-100 p-4 rounded-xl text-center min-w-[80px] group-hover:bg-[#00c569] group-hover:text-white transition-colors">
                      <p className="text-xs font-bold uppercase">Mar</p>
                      <p className="text-2xl font-black">12</p>
                   </div>
                   <div>
                      <h5 className="font-bold text-gray-900 text-lg">Food Expo Greece 2025</h5>
                      <p className="text-gray-500 text-sm">Our team will be showcasing organic oil seeds and spices.</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;