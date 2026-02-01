import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function BrowseByBrand() {
  const popularBrands = [
    { name: 'Tesla', logo: '🔋', count: 45 },
    { name: 'BMW', logo: '🏁', count: 89 },
    { name: 'Mercedes-Benz', logo: '⭐', count: 67 },
    { name: 'Audi', logo: '🔷', count: 54 },
    { name: 'Porsche', logo: '🏎️', count: 32 },
    { name: 'Toyota', logo: '🚗', count: 123 },
    { name: 'Honda', logo: '🔧', count: 98 },
    { name: 'Ford', logo: '🛻', count: 76 },
    { name: 'Chevrolet', logo: '⚡', count: 65 },
    { name: 'Lexus', logo: '💎', count: 43 },
    { name: 'Nissan', logo: '🌟', count: 71 },
    { name: 'Hyundai', logo: '🏆', count: 82 }
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] bg-clip-text text-transparent"
          >
            Browse by Brand
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Explore our collection by your favorite car manufacturers
          </motion.p>
        </div>

        {/* Brand Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularBrands.map((brand, index) => (
            <Link
              key={brand.name}
              to={`/listings?brand=${encodeURIComponent(brand.name)}`}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-[#1A1A1A]/50 backdrop-blur-xl rounded-2xl border border-gray-800 p-6 text-center hover:border-[#00D7FF] transition-all group cursor-pointer"
              >
                {/* Logo/Icon */}
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
                  {brand.logo}
                </div>
                
                {/* Brand Name */}
                <h3 className="mb-2 text-white group-hover:text-[#00D7FF] transition-colors">
                  {brand.name}
                </h3>
                
                {/* Car Count */}
                <p className="text-sm text-gray-500">
                  {brand.count} cars
                </p>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-xl hover:shadow-[0_0_30px_rgba(0,215,255,0.5)] transition-all"
          >
            View All Brands
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
