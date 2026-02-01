import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Grid3x3, List, SlidersHorizontal } from 'lucide-react';
import { mockCars } from '../../data/mockData';
import FilterSidebar from '../listings/FilterSidebar';
import CarCard from '../shared/CarCard';
import CarListItem from '../listings/CarListItem';
import { Button } from '../ui/button'; // ✅ correct

export default function CarListingPage() {
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filteredCars, setFilteredCars] = useState(mockCars);
  const [sortBy, setSortBy] = useState('featured');

  // Filters state
  const [filters, setFilters] = useState({
    priceRange: [0, 150000],
    mileageRange: [0, 100000],
    fuelType: [] as string[],
    transmission: [] as string[],
    category: [] as string[],
    yearRange: [2018, 2024],
    brands: [] as string[]
  });

  useEffect(() => {
    // Apply filters from URL params
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let filtered = [...mockCars];

    if (category) {
      filtered = filtered.filter(car => car.category === category);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(car =>
        car.brand.toLowerCase().includes(searchLower) ||
        car.model.toLowerCase().includes(searchLower)
      );
    }

    // Apply other filters
    filtered = filtered.filter(car => {
      const priceMatch = car.price >= filters.priceRange[0] && car.price <= filters.priceRange[1];
      const mileageMatch = car.mileage >= filters.mileageRange[0] && car.mileage <= filters.mileageRange[1];
      const fuelMatch = filters.fuelType.length === 0 || filters.fuelType.includes(car.fuelType);
      const transMatch = filters.transmission.length === 0 || filters.transmission.includes(car.transmission);
      const catMatch = filters.category.length === 0 || filters.category.includes(car.category);
      const yearMatch = car.year >= filters.yearRange[0] && car.year <= filters.yearRange[1];
      const brandMatch = filters.brands.length === 0 || filters.brands.includes(car.brand);

      return priceMatch && mileageMatch && fuelMatch && transMatch && catMatch && yearMatch && brandMatch;
    });

    // Apply sorting
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'mileage') {
      filtered.sort((a, b) => a.mileage - b.mileage);
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => b.year - a.year);
    }

    setFilteredCars(filtered);
  }, [searchParams, filters, sortBy]);

  return (
    <div className="min-h-screen pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-gradient mb-2">Browse Cars</h1>
            <p className="text-gray-400">{filteredCars.length} vehicles available</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#00D7FF]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="mileage">Lowest Mileage</option>
            </select>

            {/* View Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] text-white'
                    : 'bg-[#1A1A1A] text-gray-400 hover:text-white'
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] text-white'
                    : 'bg-[#1A1A1A] text-gray-400 hover:text-white'
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden p-2 bg-[#1A1A1A] rounded-lg"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? 'block' : 'hidden'} md:block`}>
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>

          {/* Car Grid/List */}
          <div className="flex-1">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car, index) => (
                  <motion.div
                    key={car.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <CarCard car={car} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredCars.map((car, index) => (
                  <motion.div
                    key={car.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <CarListItem car={car} />
                  </motion.div>
                ))}
              </div>
            )}

            {filteredCars.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-400 mb-4">No cars found matching your criteria</p>
                <Button onClick={() => setFilters({
                  priceRange: [0, 150000],
                  mileageRange: [0, 100000],
                  fuelType: [],
                  transmission: [],
                  category: [],
                  yearRange: [2018, 2024],
                  brands: []
                })}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}