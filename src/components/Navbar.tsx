import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTransparent = isHomePage && !isScrolled;
  const navPosition = isHomePage ? 'fixed' : 'sticky';

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Applications', path: '/applications' },
    { name: 'Projects', path: '/projects' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className={`${navPosition} top-0 w-full z-50 transition-all duration-300 ${isTransparent ? 'bg-transparent py-2' : 'bg-white border-b border-gray-100 shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${isTransparent ? 'bg-white' : 'bg-[#00E65B]'}`}>
                <div className={`w-4 h-4 rounded-sm transform rotate-45 transition-colors ${isTransparent ? 'bg-[#00E65B]' : 'bg-white'}`}></div>
              </div>
              <span className={`font-bold text-xl tracking-tight transition-colors ${isTransparent ? 'text-white' : 'text-gray-900'}`}>Pavni Stones</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.path) 
                    ? (isTransparent ? 'text-white font-bold' : 'text-[#00E65B]') 
                    : (isTransparent ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-gray-900')
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 transition-colors ${isTransparent ? 'text-white/60' : 'text-gray-400'}`} />
              <input
                type="text"
                placeholder="Search products..."
                className={`pl-9 pr-4 py-2 border rounded-full text-sm focus:outline-none transition-all w-48 ${
                  isTransparent 
                    ? 'bg-white/10 border-white/20 text-white placeholder-white/60 focus:bg-white/20 focus:border-white/40' 
                    : 'bg-gray-50 border-transparent text-gray-900 focus:bg-white focus:border-gray-200'
                }`}
              />
            </div>
            <Link
              to="/contact"
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                isTransparent 
                  ? 'bg-white text-gray-900 hover:bg-gray-100' 
                  : 'bg-[#00E65B] hover:bg-[#00CC52] text-white'
              }`}
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none transition-colors ${isTransparent ? 'text-white' : 'text-gray-600 hover:text-gray-900'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 top-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path) ? 'text-[#00E65B] bg-green-50' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-3 py-2">
              <Link
                to="/contact"
                className="block w-full text-center bg-[#00E65B] text-white px-4 py-2 rounded-md font-medium"
                onClick={() => setIsOpen(false)}
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
