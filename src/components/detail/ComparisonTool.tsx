import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GitCompare, X, Plus } from 'lucide-react';
import { Car, mockCars } from '../../data/mockData';
import { imageMap } from '../../utils/imageMap';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ComparisonToolProps {
  currentCar: Car;
}

export default function ComparisonTool({ currentCar }: ComparisonToolProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  
  const otherCars = mockCars.filter(car => car.id !== currentCar.id).slice(0, 3);

  const comparisonData = [
    { label: 'Price', key: 'price', format: (v: number) => `$${v.toLocaleString()}` },
    { label: 'Mileage', key: 'mileage', format: (v: number) => `${v.toLocaleString()} mi` },
    { label: 'Year', key: 'year', format: (v: number) => v.toString() },
    { label: 'Fuel Type', key: 'fuelType', format: (v: string) => v },
    { label: 'Transmission', key: 'transmission', format: (v: string) => v },
    { label: 'Rating', key: 'rating', format: (v: number) => `${v} ★` }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card rounded-3xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D7FF]/20 to-[#8A2BE2]/20 border border-[#00D7FF]/30 flex items-center justify-center">
            <GitCompare className="w-5 h-5 text-[#00D7FF]" />
          </div>
          <h3 className="text-white">Compare Vehicles</h3>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-white transition-all"
        >
          {isOpen ? 'Close' : 'Compare'}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            {/* Select Car to Compare */}
            {!selectedCar && (
              <div>
                <p className="text-sm text-gray-400 mb-3">Select a car to compare with:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {otherCars.map(car => (
                    <button
                      key={car.id}
                      onClick={() => setSelectedCar(car)}
                      className="glass-card p-3 rounded-xl hover:border-[#00D7FF] transition-all text-left"
                    >
                      <ImageWithFallback
                        src={imageMap[car.image]}
                        alt={`${car.brand} ${car.model}`}
                        className="w-full h-24 object-cover rounded-lg mb-2"
                      />
                      <p className="text-white text-sm">{car.brand} {car.model}</p>
                      <p className="text-xs text-gray-400">${car.price.toLocaleString()}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Comparison Table */}
            {selectedCar && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-gray-400">Comparing with: {selectedCar.brand} {selectedCar.model}</p>
                  <button
                    onClick={() => setSelectedCar(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-all"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 text-sm text-gray-400">Specification</th>
                        <th className="text-center py-3 text-sm text-[#00D7FF]">Current</th>
                        <th className="text-center py-3 text-sm text-[#8A2BE2]">Compare</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonData.map((item, index) => (
                        <tr key={item.label} className="border-b border-white/5">
                          <td className="py-3 text-sm text-gray-400">{item.label}</td>
                          <td className="py-3 text-center text-white text-sm">
                            {item.format((currentCar as any)[item.key])}
                          </td>
                          <td className="py-3 text-center text-white text-sm">
                            {item.format((selectedCar as any)[item.key])}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
