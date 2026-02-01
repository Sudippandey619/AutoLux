import { motion } from 'motion/react';
import { Heart, Gauge, Fuel, Settings, MapPin, Star, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Car } from '../../data/mockData';
import { imageMap } from '../../utils/imageMap';
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useAuth } from '../../context/AuthContext';
import LoginModal from '../auth/LoginModal';

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleLikeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    setIsLiked(!isLiked);
  };

  return (
    <>
      <Link to={`/car/${car.id}`}>
        <motion.div
          whileHover={{ y: -8 }}
          className="glass-card rounded-3xl overflow-hidden group cursor-pointer"
        >
          {/* Image Container with 3D Tilt Effect */}
          <div className="relative h-64 overflow-hidden perspective-1000">
            <motion.div
              whileHover={{ scale: 1.1, rotateY: 5, rotateX: 5 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full transform-3d"
            >
              <ImageWithFallback
                src={imageMap[car.image]}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            {/* Like Button */}
            <button
              onClick={handleLikeClick}
              className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-full hover:bg-black/70 transition-all z-10"
            >
              <Heart
                className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`}
              />
            </button>

            {/* Certified Badge */}
            {car.certified && (
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#00D7FF]/90 backdrop-blur-sm rounded-full flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-white" />
                <span className="text-xs text-white">Certified</span>
              </div>
            )}

            {/* Price Tag */}
            <div className="absolute bottom-4 left-4 px-4 py-2 bg-black/70 backdrop-blur-md rounded-xl border border-white/10">
              <div className="text-2xl text-white">${car.price.toLocaleString()}</div>
            </div>
          </div>

          {/* Car Info */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl text-white mb-1">
                  {car.brand} {car.model}
                </h3>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{car.location}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 bg-[#8A2BE2]/20 rounded-lg">
                <Star className="w-4 h-4 text-[#8A2BE2] fill-[#8A2BE2]" />
                <span className="text-sm text-white">{car.rating}</span>
              </div>
            </div>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Gauge className="w-4 h-4 text-[#00D7FF]" />
                <span className="text-xs">{car.mileage.toLocaleString()}mi</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Fuel className="w-4 h-4 text-[#00D7FF]" />
                <span className="text-xs">{car.fuelType}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Settings className="w-4 h-4 text-[#00D7FF]" />
                <span className="text-xs">{car.transmission}</span>
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2">
              {car.features.slice(0, 2).map((feature) => (
                <span
                  key={feature}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
                >
                  {feature}
                </span>
              ))}
              {car.features.length > 2 && (
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                  +{car.features.length - 2} more
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
    </>
  );
}