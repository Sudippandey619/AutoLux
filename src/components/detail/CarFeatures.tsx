import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { Car } from '../../data/mockData';

interface CarFeaturesProps {
  car: Car;
}

export default function CarFeatures({ car }: CarFeaturesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-3xl p-6"
    >
      <h3 className="text-white mb-6">Key Features</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {car.features.map((feature, index) => (
          <motion.div
            key={feature}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
          >
            <CheckCircle className="w-5 h-5 text-[#00D7FF] flex-shrink-0" />
            <span className="text-gray-300">{feature}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
