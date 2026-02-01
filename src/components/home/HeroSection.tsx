import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button'; // ✅ correct
import { imageMap } from '../../utils/imageMap';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-radial opacity-50" />
      
      {/* 3D Rotating Car */}
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full perspective-1000 hidden lg:block"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="transform-3d w-full h-full flex items-center justify-center"
          whileHover={{ rotateY: 15, scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <img
            src={imageMap['luxury sports car']}
            alt="Luxury Car"
            className="w-[800px] h-auto object-contain drop-shadow-2xl animate-float"
          />
        </motion.div>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-gradient-to-r from-[#00D7FF]/20 to-[#8A2BE2]/20 border border-[#00D7FF]/30 rounded-full mb-6"
            >
              <span className="text-[#00D7FF] text-sm">✨ Premium Automobiles Marketplace</span>
            </motion.div>

            <h1 className="mb-6">
              Discover Your
              <span className="text-gradient block mt-2">Dream Car</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              Experience the future of car buying with AI-powered assistance, 
              3D visualization, and a curated selection of premium pre-owned vehicles.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/listings">
                <Button
                  variant="primary"
                  size="lg"
                  glow
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                >
                  Buy a Car
                </Button>
              </Link>
              <Link to="/sell">
                <Button variant="outline" size="lg">
                  Sell Your Car
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12">
              {[
                { value: '50K+', label: 'Happy Customers' },
                { value: '10K+', label: 'Cars Sold' },
                { value: '4.9★', label: 'Average Rating' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="text-3xl text-gradient mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#00D7FF]/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#8A2BE2]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
    </section>
  );
}
