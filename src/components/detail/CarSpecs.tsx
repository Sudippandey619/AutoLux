import { motion } from 'motion/react';
import { Gauge, Fuel, Settings, Calendar, Palette, Users, Shield, Award } from 'lucide-react';
import { Car } from '../../data/mockData';

interface CarSpecsProps {
  car: Car;
}

export default function CarSpecs({ car }: CarSpecsProps) {
  const specs = [
    { icon: Gauge, label: 'Mileage', value: `${car.mileage.toLocaleString()} miles` },
    { icon: Fuel, label: 'Fuel Type', value: car.fuelType },
    { icon: Settings, label: 'Transmission', value: car.transmission },
    { icon: Calendar, label: 'Year', value: car.year.toString() },
    { icon: Palette, label: 'Color', value: car.color },
    { icon: Users, label: 'Owners', value: car.owners === 1 ? 'Single Owner' : `${car.owners} Owners` },
    { icon: Shield, label: 'Warranty', value: 'Available' },
    { icon: Award, label: 'Condition', value: 'Excellent' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-3xl p-6"
    >
      <h3 className="text-white mb-6">Specifications</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {specs.map((spec, index) => (
          <motion.div
            key={spec.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="text-center"
          >
            <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-[#00D7FF]/20 to-[#8A2BE2]/20 border border-[#00D7FF]/30 flex items-center justify-center">
              <spec.icon className="w-6 h-6 text-[#00D7FF]" />
            </div>
            <p className="text-xs text-gray-400 mb-1">{spec.label}</p>
            <p className="text-white">{spec.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Description */}
      <div className="mt-8 pt-6 border-t border-white/10">
        <h4 className="text-white mb-3">About This Vehicle</h4>
        <p className="text-gray-400">{car.description}</p>
      </div>
    </motion.div>
  );
}
