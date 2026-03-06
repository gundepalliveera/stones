import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, ArrowRight, ChevronDown, X, Building2, CheckCircle2 } from 'lucide-react';

export default function Products() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedApplications, setSelectedApplications] = useState<string[]>([]);

  const allProducts = [
    { id: 1, name: 'Interlocking Paver Grey', category: 'Interlocking Paver', color: 'Grey', size: '200x100x80 mm', strength: 'M40', application: ['Driveway', 'Parking', 'Walkway'], image: 'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62' },
    { id: 2, name: 'Interlocking Paver Red', category: 'Interlocking Paver', color: 'Red', size: '200x100x80 mm', strength: 'M40', application: ['Driveway', 'Parking'], image: 'https://images.unsplash.com/photo-1523419409543-a5e549c1c1f9' },
    { id: 3, name: 'Interlocking Paver Yellow', category: 'Interlocking Paver', color: 'Yellow', size: '200x100x80 mm', strength: 'M40', application: ['Garden', 'Walkway'], image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443' },
    { id: 4, name: 'Interlocking Paver Zigzag', category: 'Interlocking Paver', color: 'Grey', size: '220x110x80 mm', strength: 'M40', application: ['Parking', 'Driveway'], image: 'https://images.unsplash.com/photo-1588854337115-1c67d9247e4d' },
    { id: 5, name: 'Interlocking Paver Square', category: 'Interlocking Paver', color: 'Charcoal', size: '200x200x80 mm', strength: 'M40', application: ['Walkway', 'Garden'], image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea' },
    { id: 6, name: 'Cobblestone Granite', category: 'Cobblestone', color: 'Grey', size: '100x100x60 mm', strength: 'M35', application: ['Heritage Streets', 'Garden'], image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439' },
    { id: 7, name: 'Cobblestone Sandstone', category: 'Cobblestone', color: 'Brown', size: '100x100x60 mm', strength: 'M35', application: ['Walkway', 'Landscape'], image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0' },
    { id: 8, name: 'Cobblestone Basalt', category: 'Cobblestone', color: 'Black', size: '100x100x60 mm', strength: 'M40', application: ['Plaza', 'Street'], image: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc' },
    { id: 9, name: 'Cobblestone Rustic', category: 'Cobblestone', color: 'Mixed', size: '100x100x60 mm', strength: 'M35', application: ['Garden', 'Landscape'], image: 'https://images.unsplash.com/photo-1581093588401-22c0bba56c7a' },
    { id: 10, name: 'Cobblestone Heritage', category: 'Cobblestone', color: 'Grey', size: '100x100x60 mm', strength: 'M35', application: ['Historic Streets'], image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443' },
    { id: 11, name: 'Limestone Slab Beige', category: 'Limestone', color: 'Beige', size: '600x600x20 mm', strength: 'Natural Stone', application: ['Patio', 'Outdoor Flooring'], image: 'https://images.unsplash.com/photo-1526401485004-2aa7f3a2f3f5' },
    { id: 12, name: 'Limestone Slab Ivory', category: 'Limestone', color: 'Ivory', size: '600x600x20 mm', strength: 'Natural Stone', application: ['Patio', 'Courtyard'], image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17' },
    { id: 13, name: 'Limestone Slab Sand', category: 'Limestone', color: 'Sand', size: '600x300x20 mm', strength: 'Natural Stone', application: ['Walkway', 'Garden'], image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df' },
    { id: 14, name: 'Limestone Slab Classic', category: 'Limestone', color: 'Light Beige', size: '600x400x20 mm', strength: 'Natural Stone', application: ['Patio', 'Plaza'], image: 'https://images.unsplash.com/photo-1597149959053-9c3e1b1f3f08' },
    { id: 15, name: 'Limestone Slab Premium', category: 'Limestone', color: 'Cream', size: '800x400x20 mm', strength: 'Natural Stone', application: ['Luxury Patio'], image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29' },
    { id: 16, name: 'Wall Cladding Rustic', category: 'Wall Cladding', color: 'Brown', size: '300x100 mm', strength: 'Natural Stone', application: ['Exterior Wall'], image: 'https://images.unsplash.com/photo-1526401485004-2aa7f3a2f3f5' },
    { id: 17, name: 'Wall Cladding Modern', category: 'Wall Cladding', color: 'Grey', size: '300x100 mm', strength: 'Natural Stone', application: ['Interior Wall'], image: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17' },
    { id: 18, name: 'Wall Cladding Beige', category: 'Wall Cladding', color: 'Beige', size: '300x100 mm', strength: 'Natural Stone', application: ['Exterior Wall'], image: 'https://images.unsplash.com/photo-1526045612212-70caf35c14df' },
    { id: 19, name: 'Wall Cladding Slate', category: 'Wall Cladding', color: 'Dark Grey', size: '300x100 mm', strength: 'Natural Stone', application: ['Facade'], image: 'https://images.unsplash.com/photo-1597149959053-9c3e1b1f3f08' },
    { id: 20, name: 'Wall Cladding Premium', category: 'Wall Cladding', color: 'Mixed', size: '300x100 mm', strength: 'Natural Stone', application: ['Feature Wall'], image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29' }
  ];

  const availableCategories = Array.from(new Set(allProducts.map(p => p.category)));
  const availableColors = Array.from(new Set(allProducts.map(p => p.color)));
  const availableApplications = Array.from(new Set(allProducts.flatMap(p => p.application)));

  const toggleFilter = (state: string[], setState: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    if (state.includes(value)) {
      setState(state.filter(item => item !== value));
    } else {
      setState([...state, value]);
    }
  };

  const filteredProducts = useMemo(() => {
    return allProducts.filter(product => {
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const colorMatch = selectedColors.length === 0 || selectedColors.includes(product.color);
      const applicationMatch = selectedApplications.length === 0 || product.application.some(app => selectedApplications.includes(app));
      return categoryMatch && colorMatch && applicationMatch;
    });
  }, [selectedCategories, selectedColors, selectedApplications]);

  const removeFilter = (type: 'category' | 'color' | 'application', value: string) => {
    if (type === 'category') setSelectedCategories(prev => prev.filter(c => c !== value));
    if (type === 'color') setSelectedColors(prev => prev.filter(c => c !== value));
    if (type === 'application') setSelectedApplications(prev => prev.filter(a => a !== value));
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium">Our Product Catalog</span>
        </div>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Our Product Catalog
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Premium paving stones for every architectural need, crafted with precision and durability.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-28">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                <SlidersHorizontal className="w-5 h-5 text-[#00E65B]" />
                <h2 className="text-lg font-bold text-gray-900">Product Selector</h2>
              </div>

              {/* Filters */}
              <div className="space-y-8">
                {/* Category */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                    </svg>
                    Category
                  </h3>
                  <div className="space-y-3">
                    {availableCategories.map((category, i) => {
                      const isSelected = selectedCategories.includes(category);
                      return (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleFilter(selectedCategories, setSelectedCategories, category)}>
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-[#00E65B] border-[#00E65B]' : 'border-gray-300 group-hover:border-[#00E65B]'}`}>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <span className={`transition-colors ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>{category}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Color */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-gray-200"></div>
                    Color
                  </h3>
                  <div className="space-y-3">
                    {availableColors.map((color, i) => {
                      const isSelected = selectedColors.includes(color);
                      return (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleFilter(selectedColors, setSelectedColors, color)}>
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-[#00E65B] border-[#00E65B]' : 'border-gray-300 group-hover:border-[#00E65B]'}`}>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <span className={`transition-colors ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>{color}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Application */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    Application
                  </h3>
                  <div className="space-y-3">
                    {availableApplications.map((app, i) => {
                      const isSelected = selectedApplications.includes(app);
                      return (
                        <label key={i} className="flex items-center gap-3 cursor-pointer group" onClick={() => toggleFilter(selectedApplications, setSelectedApplications, app)}>
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isSelected ? 'bg-[#00E65B] border-[#00E65B]' : 'border-gray-300 group-hover:border-[#00E65B]'}`}>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <span className={`transition-colors ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>{app}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-gray-500 text-sm">Showing {filteredProducts.length} Results</span>
                <div className="flex gap-2 flex-wrap">
                  {selectedCategories.map(category => (
                    <span key={category} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-[#00E65B] text-xs font-medium">
                      {category} <X className="w-3 h-3 cursor-pointer" onClick={() => removeFilter('category', category)} />
                    </span>
                  ))}
                  {selectedColors.map(color => (
                    <span key={color} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-[#00E65B] text-xs font-medium">
                      {color} <X className="w-3 h-3 cursor-pointer" onClick={() => removeFilter('color', color)} />
                    </span>
                  ))}
                  {selectedApplications.map(app => (
                    <span key={app} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-[#00E65B] text-xs font-medium">
                      {app} <X className="w-3 h-3 cursor-pointer" onClick={() => removeFilter('application', app)} />
                    </span>
                  ))}
                  {(selectedCategories.length > 0 || selectedColors.length > 0 || selectedApplications.length > 0) && (
                    <button 
                      onClick={() => {
                        setSelectedCategories([]);
                        setSelectedColors([]);
                        setSelectedApplications([]);
                      }}
                      className="text-xs text-gray-500 hover:text-gray-900 underline ml-2"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Sort by:</span>
                <div className="relative">
                  <select className="appearance-none bg-transparent font-medium text-gray-900 pr-6 focus:outline-none cursor-pointer">
                    <option>Newest First</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center text-gray-900">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group flex flex-col">
                    <Link to={`/products/${product.id}`} className="relative block">
                      {product.tag && (
                        <div className="absolute top-4 left-4 z-10 bg-gray-900/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-md tracking-wider uppercase">
                          {product.tag}
                        </div>
                      )}
                    </Link>
                    <div className="p-6 flex flex-col flex-1">
                      <Link to={`/products/${product.id}`}>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-[#00E65B] transition-colors">{product.name}</h3>
                      </Link>
                      <p className="text-gray-500 text-sm mb-6 flex-1">
                        Strength: {product.strength} <br />
                        Applications: {product.application.join(', ')}
                      </p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="text-xs font-bold text-gray-400 tracking-wider">
                          {product.color} / {product.size}
                        </div>
                        <Link to={`/products/${product.id}`} className="inline-flex items-center text-sm font-bold text-gray-900 hover:text-[#00E65B] transition-colors">
                          View Details <ArrowRight className="ml-1 w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-gray-100">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">No products found</h3>
                  <p className="text-gray-500">Try adjusting your filters to see more results.</p>
                  <button 
                    onClick={() => {
                      setSelectedCategories([]);
                      setSelectedColors([]);
                      setSelectedApplications([]);
                    }}
                    className="mt-4 px-6 py-2 bg-[#00E65B] text-white font-bold rounded-xl hover:bg-[#00CC52] transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2">
              <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <ChevronRight className="w-5 h-5 transform rotate-180" />
              </button>
              <button className="w-10 h-10 rounded-xl bg-[#00E65B] text-white font-bold flex items-center justify-center">1</button>
              <button className="w-10 h-10 rounded-xl border border-transparent hover:bg-gray-100 text-gray-700 font-medium flex items-center justify-center transition-colors">2</button>
              <button className="w-10 h-10 rounded-xl border border-transparent hover:bg-gray-100 text-gray-700 font-medium flex items-center justify-center transition-colors">3</button>
              <span className="text-gray-400 px-2">...</span>
              <button className="w-10 h-10 rounded-xl border border-transparent hover:bg-gray-100 text-gray-700 font-medium flex items-center justify-center transition-colors">8</button>
              <button className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
