import { Link } from 'react-router-dom';
import { Car, TreePine, Building2, CheckCircle2 } from 'lucide-react';

export default function Applications() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative rounded-3xl overflow-hidden h-[400px] flex items-end pb-16 px-8 md:px-16">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000" 
              alt="Luxury home exterior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          </div>
          <div className="relative max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Paving Applications
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              Sustainable, durable, and aesthetically superior stone solutions for residential and commercial environments.
            </p>
          </div>
        </div>
      </section>

      {/* Versatile Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Versatile Solutions for Every Space</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Discover how our premium stones transform environments, from private gardens to major commercial developments. We provide the structural integrity and aesthetic variety needed for any scale project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Car, title: 'Driveways', desc: 'Heavy-duty stones designed to withstand vehicle loads while maintaining curb appeal.' },
              { icon: TreePine, title: 'Garden Paths', desc: 'Create serene walkways with natural textures that blend seamlessly with greenery.' },
              { icon: Building2, title: 'Commercial Areas', desc: 'Slip-resistant, high-traffic solutions for urban plazas, offices, and public spaces.' },
            ].map((solution, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center mb-6">
                  <solution.icon className="w-6 h-6 text-[#00E65B]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{solution.title}</h3>
                <p className="text-gray-500 leading-relaxed">{solution.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driveways in Action */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-1.5 h-8 bg-[#00E65B] rounded-full"></div>
            <h2 className="text-3xl font-bold text-gray-900">Driveways in Action</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern driveway" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Durability meets Design</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Driveways require materials that are as tough as they are beautiful. Our selection features high-compressive strength stones that resist cracking and weather erosion.
              </p>
              
              <div className="bg-green-50 rounded-2xl p-8 mb-8 border-l-4 border-[#00E65B]">
                <h4 className="font-bold text-gray-900 mb-4">Recommended Stones:</h4>
                <ul className="space-y-3">
                  {[
                    'Basalt Cobblestones - Superior load-bearing strength',
                    'Granite Pavers - Slip-resistant and oil-repellent',
                    'Porphyry Cubes - Natural self-leveling qualities'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-[#00E65B] mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 border border-gray-900 text-base font-bold rounded-xl text-gray-900 hover:bg-gray-900 hover:text-white transition-colors">
                View Driveway Catalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Serene Garden Paths */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-1.5 h-8 bg-[#00E65B] rounded-full"></div>
            <h2 className="text-3xl font-bold text-gray-900">Serene Garden Paths</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Natural Harmony</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Paths are the veins of a landscape. Our stones offer a variety of organic textures and muted tones to complement floral arrangements and architectural foliage.
              </p>
              
              <div className="bg-green-50 rounded-2xl p-8 mb-8 border-l-4 border-[#00E65B]">
                <h4 className="font-bold text-gray-900 mb-4">Recommended Stones:</h4>
                <ul className="space-y-3">
                  {[
                    'Sandstone Flagstones - Warm, earthy color palettes',
                    'Slate Walkways - Sleek, moisture-resistant surface',
                    'Limestone Pavers - Sophisticated and cooling to the touch'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-[#00E65B] mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 border border-gray-900 text-base font-bold rounded-xl text-gray-900 hover:bg-gray-900 hover:text-white transition-colors">
                Garden Stone Gallery
              </Link>
            </div>
            <div className="order-1 lg:order-2 rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1558904541-efa843a96f09?auto=format&fit=crop&q=80&w=1200" 
                alt="Garden path" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-[#111827] rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to start your project?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Our experts can help you select the perfect stone for your specific environment and budget requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-[#00E65B] hover:bg-[#00CC52] transition-colors">
              Request Samples
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 border border-gray-600 text-base font-bold rounded-xl text-white hover:bg-gray-800 transition-colors">
              Talk to a Consultant
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
