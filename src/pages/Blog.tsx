import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid, List, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Blog() {
  const posts = [
    { id: 1, title: 'Sustainable Paving Trends for 2024', desc: 'Exploring the shift towards eco-friendly materials and permeable stone solutions for urban infrastructure.', category: 'LANDSCAPE DESIGN', date: 'Oct 24, 2023', img: '/images/projects/1.jpg' },
    { id: 2, title: 'The Resurgence of Granite in Urban Design', desc: 'How durability and modern aesthetic are bringing granite back to the forefront of city planning.', category: 'TRENDS', date: 'Oct 18, 2023', img: '/images/projects/2.jpg' },
    { id: 3, title: 'Essential Guide to Natural Stone Care', desc: 'Protecting your investment: Professional tips for sealing, cleaning, and maintaining luxury stone surfaces.', category: 'MAINTENANCE', date: 'Oct 12, 2023', img: '/images/projects/3.jpg' },
    { id: 4, title: 'The Art of Cobblestone Installation', desc: 'A technical deep dive into classic European paving methods for modern high-traffic driveways.', category: 'CASE STUDIES', date: 'Oct 05, 2023', img: '/images/projects/4.jpg' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="relative rounded-3xl overflow-hidden mb-16 aspect-[21/9] flex items-center">
          <div className="absolute inset-0">
            <img 
              src="/images/hero/1.jpg" 
              alt="Architecture" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent"></div>
          </div>
          <div className="relative max-w-2xl px-8 md:px-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-0.5 bg-[#00E65B]"></div>
              <span className="text-[#00E65B] text-sm font-bold tracking-widest uppercase">INDUSTRY INSIGHTS</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
              Elevating Architecture with Natural Stone
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Discover the latest trends in sustainable paving, architectural textures, and timeless landscaping techniques.
            </p>
            <div className="flex items-center gap-4">
              <span className="bg-[#00E65B]/20 text-[#00E65B] border border-[#00E65B]/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Featured</span>
              <span className="text-gray-400 text-sm">5 min read</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Latest Posts</h2>
              <div className="flex gap-2">
                <button className="p-2 text-[#00E65B] bg-green-50 rounded-lg"><LayoutGrid className="w-5 h-5" /></button>
                <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"><List className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {posts.map((post) => (
                <div key={post.id} className="group cursor-pointer">
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] mb-6">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold tracking-wider uppercase mb-3">
                    <span className="text-[#00E65B]">{post.category}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="text-gray-500">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00E65B] transition-colors">{post.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">{post.desc}</p>
                  <Link to="#" className="inline-flex items-center text-sm font-bold text-[#00E65B] hover:text-[#00CC52] transition-colors">
                    Read More <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2">
              <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-xl bg-[#00E65B] text-white font-bold flex items-center justify-center">1</button>
              <button className="w-10 h-10 rounded-xl border border-transparent hover:bg-gray-100 text-gray-700 font-medium flex items-center justify-center transition-colors">2</button>
              <button className="w-10 h-10 rounded-xl border border-transparent hover:bg-gray-100 text-gray-700 font-medium flex items-center justify-center transition-colors">3</button>
              <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 flex-shrink-0 space-y-12">
            {/* Newsletter */}
            <div className="bg-green-50 rounded-3xl p-8 border border-green-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Weekly Insights</h3>
              <p className="text-gray-600 text-sm mb-6">Subscribe to receive exclusive guides and industry news directly in your inbox.</p>
              <form className="space-y-3">
                <input type="email" placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#00E65B] focus:border-transparent outline-none transition-all bg-white" />
                <button type="submit" className="w-full bg-[#00E65B] hover:bg-[#00CC52] text-white font-bold py-3 rounded-xl transition-colors">
                  Subscribe Now
                </button>
              </form>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Categories</h3>
              <ul className="space-y-4">
                {[
                  { name: 'Landscape Design', count: 12 },
                  { name: 'Stone Maintenance', count: 8 },
                  { name: 'Architectural Trends', count: 15 },
                  { name: 'Case Studies', count: 6 },
                  { name: 'Corporate News', count: 4 },
                ].map((cat, i) => (
                  <li key={i}>
                    <Link to="#" className="flex items-center justify-between group">
                      <span className="text-gray-600 group-hover:text-[#00E65B] transition-colors">{cat.name}</span>
                      <span className="bg-gray-100 text-gray-500 text-xs font-bold px-2.5 py-1 rounded-full group-hover:bg-green-50 group-hover:text-[#00E65B] transition-colors">{cat.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Posts */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Posts</h3>
              <div className="space-y-6">
                {[
                  { title: 'Revitalizing Your Patio with Quartzite', category: 'TRENDS', date: '3 days ago', img: '/images/gallery/1.jpg' },
                  { title: 'Minimalist Textures in Modernist Builds', category: 'ARCHITECTURE', date: '1 week ago', img: '/images/gallery/2.jpg' },
                  { title: 'Permeable Solutions for Stormwater', category: 'LANDSCAPE', date: '2 weeks ago', img: '/images/gallery/3.jpg' },
                ].map((post, i) => (
                  <Link key={i} to="#" className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <div className="text-[#00E65B] text-[10px] font-bold tracking-wider uppercase mb-1">{post.category}</div>
                      <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#00E65B] transition-colors leading-snug mb-1">{post.title}</h4>
                      <div className="text-xs text-gray-500">{post.date}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {['Sandstone', 'Granite', 'Outdoor Living', 'Sustainability', 'Architecture', 'Maintenance', 'Paving'].map((tag, i) => (
                  <Link key={i} to="#" className="bg-white border border-gray-200 text-gray-600 hover:border-[#00E65B] hover:text-[#00E65B] px-4 py-2 rounded-full text-sm transition-colors">
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
