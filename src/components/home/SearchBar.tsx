import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/listings?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <section className="relative z-20 -mt-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.form
        onSubmit={handleSearch}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card rounded-3xl p-3 shadow-2xl"
      >
        <div className="flex items-center gap-4">
          <div className="flex-1 flex items-center gap-3 px-4">
            <Search className="w-6 h-6 text-[#00D7FF]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by brand, model, year, price..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-400 text-lg"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 bg-gradient-to-r from-[#00D7FF] to-[#8A2BE2] rounded-2xl hover:shadow-lg hover:shadow-[#00D7FF]/50 transition-all"
          >
            Search
          </button>
        </div>
      </motion.form>
    </section>
  );
}
