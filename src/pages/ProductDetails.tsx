import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Ruler, Palette, Dumbbell, Layers, CheckCircle2 } from 'lucide-react';

export default function ProductDetails() {
  const [mainImage, setMainImage] = useState('https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&q=80&w=1200');
  const [isQuoteRequested, setIsQuoteRequested] = useState(false);

  const images = [
    'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1582582494700-7c6c1b36a0a0?auto=format&fit=crop&q=80&w=1200',
  ];
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <Link to="/products" className="hover:text-gray-900 transition-colors">Products</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium">Grey Interlocking Paver</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-24">
          {/* Left - Images */}
          <div className="space-y-4">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden relative group cursor-zoom-in bg-gray-200">
              <img 
                src={mainImage} 
                alt="Interlocking Paver" 
                className="w-full h-full object-cover transition-opacity duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
                Roll over to zoom texture
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <div 
                  key={i} 
                  onClick={() => setMainImage(img)}
                  className={`aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-colors ${mainImage === img ? 'border-[#00E65B]' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Right - Details */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-[#00E65B] text-xs font-semibold tracking-wide uppercase mb-6">
              PREMIUM SERIES
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-6 tracking-tight">
              Grey Interlocking Paver - Classic
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              Our signature interlocking paver combines exceptional durability with a timeless aesthetic. Engineered for heavy-duty traffic areas while maintaining a sophisticated architectural finish. Perfect for commercial plazas and high-end residential projects.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Ruler className="w-5 h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Dimensions</div>
                  <div className="font-bold text-gray-900">200 × 100 × 80 mm</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Palette className="w-5 h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Color</div>
                  <div className="font-bold text-gray-900">Slate Gray / Ash</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Dumbbell className="w-5 h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Strength</div>
                  <div className="font-bold text-gray-900">M40 Grade Concrete</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Layers className="w-5 h-5 text-[#00E65B]" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Finish</div>
                  <div className="font-bold text-gray-900">Anti-skid Matte</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Request a Custom Quote</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Quantity (Sq. Ft.)</label>
                  <input type="number" defaultValue="500" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#00E65B] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Project Timeline</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#00E65B] focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white appearance-none">
                    <option>Within 1 Month</option>
                    <option>1-3 Months</option>
                    <option>3+ Months</option>
                  </select>
                </div>
              </div>
              <button 
                onClick={() => {
                  setIsQuoteRequested(true);
                  setTimeout(() => setIsQuoteRequested(false), 3000);
                }}
                disabled={isQuoteRequested}
                className={`w-full font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 ${isQuoteRequested ? 'bg-green-100 text-[#00E65B]' : 'bg-[#00E65B] hover:bg-[#00CC52] text-white'}`}
              >
                {isQuoteRequested ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Quote Requested!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Get Pricing & Availability
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Recommended Applications */}
        <div className="mb-24">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Recommended Applications</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Residential Driveways', desc: 'Durable, aesthetic, and low maintenance', img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600' },
              { title: 'Commercial Plazas', desc: 'High-traffic resistance and structural integrity', img: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&q=80&w=600' },
              { title: 'Public Walkways', desc: 'Universal accessibility and weather resistance', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=600' },
            ].map((app, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden aspect-[4/3] group">
                <img src={app.img} alt={app.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-lg mb-1">{app.title}</h3>
                  <p className="text-gray-300 text-sm">{app.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Similar Products */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Similar Products</h2>
            <Link to="/products" className="text-[#00E65B] font-medium hover:text-[#00CC52] transition-colors flex items-center">
              View All Products <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'Classic Red Paver', series: 'Heritage Series', img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&q=80&w=400' },
              { title: 'Sandstone Yellow', series: 'Natural Earth Series', img: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=400' },
              { title: 'Charcoal Grip', series: 'Performance Series', img: 'https://images.unsplash.com/photo-1529429617124-aee7119e4c6d?auto=format&fit=crop&q=80&w=400' },
              { title: 'Granite Fleck', series: 'Premium Series', img: 'https://images.unsplash.com/photo-1523419409543-a5e549c1c1f9?auto=format&fit=crop&q=80&w=400' },
            ].map((product, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="rounded-2xl overflow-hidden aspect-square mb-4">
                  <img src={product.img} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{product.title}</h3>
                <p className="text-sm text-gray-500">{product.series}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
