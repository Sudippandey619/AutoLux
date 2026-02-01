import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { useState } from 'react';

interface FilterSidebarProps {
  filters: {
    priceRange: [number, number];
    mileageRange: [number, number];
    fuelType: string[];
    transmission: string[];
    category: string[];
    yearRange: [number, number];
    brands: string[];
  };
  setFilters: (filters: any) => void;
}

export default function FilterSidebar({ filters, setFilters }: FilterSidebarProps) {
  const [searchBrand, setSearchBrand] = useState('');
  
  const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
  const transmissions = ['Automatic', 'Manual'];
  const categories = ['SUV', 'Sedan', 'Hatchback', 'Electric', 'Luxury'];
  
  // All major car brands
  const allBrands = [
    'Audi', 'BMW', 'Mercedes-Benz', 'Porsche', 'Volkswagen',
    'Tesla', 'Ford', 'Chevrolet', 'Dodge', 'Jeep',
    'Toyota', 'Honda', 'Nissan', 'Mazda', 'Subaru',
    'Lexus', 'Infiniti', 'Acura',
    'Hyundai', 'Kia', 'Genesis',
    'Volvo', 'Land Rover', 'Jaguar', 'Aston Martin', 'Bentley',
    'Ferrari', 'Lamborghini', 'Maserati', 'Alfa Romeo',
    'Mini', 'Fiat', 'Peugeot', 'Renault', 'Citroën'
  ].sort();

  const filteredBrands = allBrands.filter(brand => 
    brand.toLowerCase().includes(searchBrand.toLowerCase())
  );

  const handleCheckbox = (type: 'fuelType' | 'transmission' | 'category' | 'brands', value: string) => {
    const current = filters[type];
    if (current.includes(value)) {
      setFilters({ ...filters, [type]: current.filter((v: string) => v !== value) });
    } else {
      setFilters({ ...filters, [type]: [...current, value] });
    }
  };

  const clearAllFilters = () => {
    setFilters({
      priceRange: [0, 150000],
      mileageRange: [0, 100000],
      fuelType: [],
      transmission: [],
      category: [],
      yearRange: [2018, 2024],
      brands: []
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full md:w-80 glass-card rounded-3xl p-6 h-fit sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white">Filters</h3>
        <button
          onClick={clearAllFilters}
          className="text-sm text-gray-400 hover:text-[#00D7FF] transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        {/* Brand Filter */}
        <div>
          <label className="text-white mb-3 block">Car Brand</label>
          <input
            type="text"
            placeholder="Search brands..."
            value={searchBrand}
            onChange={(e) => setSearchBrand(e.target.value)}
            className="w-full px-4 py-2 mb-3 bg-[#0D0D0D] border border-gray-700 rounded-xl focus:border-[#00D7FF] focus:outline-none text-white placeholder-gray-500"
          />
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {filteredBrands.map((brand) => (
              <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleCheckbox('brands', brand)}
                  className="w-5 h-5 rounded border-gray-600 text-[#00D7FF] focus:ring-[#00D7FF] focus:ring-offset-0 bg-[#1A1A1A]"
                />
                <span className="text-gray-300 group-hover:text-white transition-colors">
                  {brand}
                </span>
              </label>
            ))}
          </div>
          {filters.brands.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {filters.brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => handleCheckbox('brands', brand)}
                  className="px-3 py-1 bg-[#00D7FF]/20 text-[#00D7FF] text-xs rounded-full flex items-center gap-2 hover:bg-[#00D7FF]/30 transition-colors"
                >
                  {brand}
                  <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Price Range */}
        <div>
          <label className="text-white mb-3 block">Price Range</label>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="150000"
              step="5000"
              value={filters.priceRange[1]}
              onChange={(e) =>
                setFilters({ ...filters, priceRange: [0, parseInt(e.target.value)] })
              }
              className="w-full accent-[#00D7FF]"
            />
            <div className="flex justify-between text-sm text-gray-400">
              <span>$0</span>
              <span>${filters.priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Mileage Range */}
        <div>
          <label className="text-white mb-3 block">Mileage</label>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="100000"
              step="5000"
              value={filters.mileageRange[1]}
              onChange={(e) =>
                setFilters({ ...filters, mileageRange: [0, parseInt(e.target.value)] })
              }
              className="w-full accent-[#00D7FF]"
            />
            <div className="flex justify-between text-sm text-gray-400">
              <span>0 mi</span>
              <span>{filters.mileageRange[1].toLocaleString()} mi</span>
            </div>
          </div>
        </div>

        {/* Year Range */}
        <div>
          <label className="text-white mb-3 block">Model Year</label>
          <div className="space-y-2">
            <input
              type="range"
              min="2018"
              max="2024"
              value={filters.yearRange[0]}
              onChange={(e) =>
                setFilters({ ...filters, yearRange: [parseInt(e.target.value), 2024] })
              }
              className="w-full accent-[#00D7FF]"
            />
            <div className="flex justify-between text-sm text-gray-400">
              <span>{filters.yearRange[0]}</span>
              <span>2024</span>
            </div>
          </div>
        </div>

        {/* Fuel Type */}
        <div>
          <label className="text-white mb-3 block">Fuel Type</label>
          <div className="space-y-2">
            {fuelTypes.map((fuel) => (
              <label key={fuel} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.fuelType.includes(fuel)}
                  onChange={() => handleCheckbox('fuelType', fuel)}
                  className="w-5 h-5 rounded border-gray-600 text-[#00D7FF] focus:ring-[#00D7FF] focus:ring-offset-0 bg-[#1A1A1A]"
                />
                <span className="text-gray-300 group-hover:text-white transition-colors">
                  {fuel}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Transmission */}
        <div>
          <label className="text-white mb-3 block">Transmission</label>
          <div className="space-y-2">
            {transmissions.map((trans) => (
              <label key={trans} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.transmission.includes(trans)}
                  onChange={() => handleCheckbox('transmission', trans)}
                  className="w-5 h-5 rounded border-gray-600 text-[#00D7FF] focus:ring-[#00D7FF] focus:ring-offset-0 bg-[#1A1A1A]"
                />
                <span className="text-gray-300 group-hover:text-white transition-colors">
                  {trans}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="text-white mb-3 block">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCheckbox('category', cat)}
                className={`px-4 py-2 rounded-xl text-sm transition-all ${
                  filters.category.includes(cat)
                    ? 'bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}