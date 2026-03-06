import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function Projects() {
  const projects = [
    { id: 1, title: 'Nexus Corporate Plaza', location: 'Singapore', category: 'COMMERCIAL', img: '/images/projects/1.jpg', className: 'md:col-span-1 md:row-span-2 aspect-[3/4] md:aspect-auto' },
    { id: 2, title: 'Crestwood Private Villa', location: 'Beverly Hills, USA', category: 'RESIDENTIAL', img: '/images/projects/2.jpg', className: 'md:col-span-1 aspect-square' },
    { id: 3, title: 'Harbor Point Boardwalk', location: 'Dubai, UAE', category: 'PUBLIC SPACES', img: '/images/projects/3.jpg', className: 'md:col-span-1 md:row-span-2 aspect-[3/4] md:aspect-auto' },
    { id: 4, title: 'Nordic Terrace House', location: 'Oslo, Norway', category: 'RESIDENTIAL', img: '/images/projects/4.jpg', className: 'md:col-span-1 aspect-square' },
    { id: 5, title: 'The Galeria Atrium', location: 'Milan, Italy', category: 'COMMERCIAL', img: '/images/projects/5.jpg', className: 'md:col-span-1 aspect-square' },
    { id: 6, title: 'Academic Quadrangle', location: 'Oxford, UK', category: 'PUBLIC SPACES', img: '/images/projects/6.jpg', className: 'md:col-span-1 aspect-square' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="text-[#00E65B] text-sm font-bold tracking-widest uppercase mb-4">PORTFOLIO</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
              Featured Architectural Projects
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              From urban landscapes to private estates, discover how our premium natural stones transform spaces into enduring architectural landmarks.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
            {['All', 'Commercial', 'Residential', 'Public Spaces'].map((tab, i) => (
              <button 
                key={i} 
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-colors ${i === 0 ? 'bg-gray-900 text-white' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            {[projects[0], projects[3]].map((project) => (
              <div key={project.id} className={`relative rounded-3xl overflow-hidden group cursor-pointer ${project.id === 1 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="text-[#00E65B] text-xs font-bold tracking-wider uppercase mb-2">{project.category}</div>
                  <h3 className="text-white font-bold text-2xl mb-2">{project.title}</h3>
                  <div className="flex items-center text-gray-300 text-sm"><MapPin className="w-4 h-4 mr-1" />{project.location}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Column 2 */}
          <div className="flex flex-col gap-6">
            {[projects[1], projects[4]].map((project) => (
              <div key={project.id} className="relative rounded-3xl overflow-hidden group cursor-pointer aspect-square">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="text-[#00E65B] text-xs font-bold tracking-wider uppercase mb-2">{project.category}</div>
                  <h3 className="text-white font-bold text-2xl mb-2">{project.title}</h3>
                  <div className="flex items-center text-gray-300 text-sm"><MapPin className="w-4 h-4 mr-1" />{project.location}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Column 3 */}
          <div className="flex flex-col gap-6">
            {[projects[2], projects[5]].map((project) => (
              <div key={project.id} className={`relative rounded-3xl overflow-hidden group cursor-pointer ${project.id === 3 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="text-[#00E65B] text-xs font-bold tracking-wider uppercase mb-2">{project.category}</div>
                  <h3 className="text-white font-bold text-2xl mb-2">{project.title}</h3>
                  <div className="flex items-center text-gray-300 text-sm"><MapPin className="w-4 h-4 mr-1" />{project.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#111827] rounded-3xl p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00E65B]/10 to-transparent"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Elevate your next project with premium natural stone.
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Our experts are ready to provide technical consultation and custom samples for your specific design requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-[#00E65B] hover:bg-[#00CC52] transition-colors">
                Contact Our Experts
              </Link>
              <Link to="/products" className="inline-flex items-center justify-center px-8 py-4 border border-gray-600 text-base font-bold rounded-xl text-white hover:bg-gray-800 transition-colors">
                Download Catalog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
