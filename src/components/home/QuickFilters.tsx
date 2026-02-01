import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

const filters = [
  { label: 'SUV', icon: '🚙', category: 'SUV' },
  { label: 'Sedan', icon: '🚗', category: 'Sedan' },
  { label: 'Hatchback', icon: '🚕', category: 'Hatchback' },
  { label: 'Electric', icon: '⚡', category: 'Electric' },
  { label: 'Luxury', icon: '💎', category: 'Luxury' }
];

export default function QuickFilters() {
  const navigate = useNavigate();

  const handleFilterClick = (category: string) => {
    navigate(`/listings?category=${category}`);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-wrap justify-center gap-4"
      >
        {filters.map((filter, index) => (
          <motion.button
            key={filter.label}
            onClick={() => handleFilterClick(filter.category)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="glass-card px-8 py-4 rounded-2xl hover:border-[#00D7FF] transition-all group"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl group-hover:scale-110 transition-transform">{filter.icon}</span>
              <span className="text-white">{filter.label}</span>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </section>
  );
}
