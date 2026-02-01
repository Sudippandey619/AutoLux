import { motion } from 'motion/react';
import { mockCars } from '../../data/mockData';
import CarCard from '../shared/CarCard';

export default function FeaturedCars() {
  const featuredCars = mockCars.slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-gradient mb-4">Featured Collection</h2>
        <p className="text-xl text-gray-400">
          Handpicked premium vehicles for discerning buyers
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredCars.map((car, index) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <CarCard car={car} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
