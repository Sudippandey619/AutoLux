import { motion } from 'motion/react';
import { Heart, Gauge, Fuel, Settings, MapPin, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Car } from '../../data/mockData';
import { imageMap } from '../../utils/imageMap';
import { useState } from 'react';
import { Button } from '../ui/button'; 
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface CarListItemProps {
  car: Car;
}

export default function CarListItem({ car }: CarListItemProps) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      whileHover={{ x: 8 }}
      className="glass-card rounded-3xl overflow-hidden p-4 flex flex-col md:flex-row gap-6"
    >
      {/* Image */}
      <Link to={`/car/${car.id}`} className="md:w-80 h-48 flex-shrink-0">
        <div className="relative h-full overflow-hidden rounded-2xl group">
          <ImageWithFallback
            src={imageMap[car.image]}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {car.certified && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-[#00D7FF]/90 backdrop-blur-sm rounded-full flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-white" />
              <span className="text-xs text-white">Certified</span>
            </div>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between mb-3">
            <Link to={`/car/${car.id}`}>
              <h3 className="text-2xl text-white hover:text-[#00D7FF] transition-colors">
                {car.brand} {car.model}
              </h3>
              <div className="flex items-center gap-4 text-gray-400 mt-1">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{car.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-[#8A2BE2] fill-[#8A2BE2]" />
                  <span className="text-sm text-white">{car.rating}</span>
                </div>
              </div>
            </Link>
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsLiked(!isLiked);
              }}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all"
            >
              <Heart
                className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
              />
            </button>
          </div>

          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{car.description}</p>

          {/* Specs */}
          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-2 text-gray-400">
              <Gauge className="w-4 h-4 text-[#00D7FF]" />
              <span className="text-sm">{car.mileage.toLocaleString()} miles</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Fuel className="w-4 h-4 text-[#00D7FF]" />
              <span className="text-sm">{car.fuelType}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Settings className="w-4 h-4 text-[#00D7FF]" />
              <span className="text-sm">{car.transmission}</span>
            </div>
            <div className="text-gray-400">
              <span className="text-sm">{car.year}</span>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-2">
            {car.features.slice(0, 3).map((feature) => (
              <span
                key={feature}
                className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
              >
                {feature}
              </span>
            ))}
            {car.features.length > 3 && (
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                +{car.features.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
          <div>
            <p className="text-sm text-gray-400">Price</p>
            <p className="text-3xl text-white">${car.price.toLocaleString()}</p>
          </div>
          <Link to={`/car/${car.id}`}>
            <Button
              variant="primary"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
