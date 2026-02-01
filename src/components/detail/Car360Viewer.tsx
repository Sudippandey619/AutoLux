import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCw, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Car } from '../../data/mockData';
import { imageMap } from '../../utils/imageMap';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface Car360ViewerProps {
  car: Car;
}

export default function Car360Viewer({ car }: Car360ViewerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);

  const handleRotate = () => {
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
    setRotation((prev) => prev + 90);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl overflow-hidden"
    >
      {/* Main Viewer */}
      <div className="relative h-[500px] bg-gradient-to-br from-[#0D0D0D] to-[#1A1A1A] overflow-hidden perspective-1000">
        <motion.div
          className="w-full h-full flex items-center justify-center transform-3d"
          animate={{ rotateY: rotation, scale: zoom }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <ImageWithFallback
            src={imageMap[car.images[currentImageIndex]]}
            alt={`${car.brand} ${car.model} view ${currentImageIndex + 1}`}
            className="max-w-full max-h-full object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Overlay Controls */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={handleRotate}
            className="p-3 glass-card rounded-xl hover:border-[#00D7FF] transition-all"
          >
            <RotateCw className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => setZoom(zoom === 1 ? 1.5 : 1)}
            className="p-3 glass-card rounded-xl hover:border-[#00D7FF] transition-all"
          >
            {zoom === 1 ? <ZoomIn className="w-5 h-5 text-white" /> : <ZoomOut className="w-5 h-5 text-white" />}
          </button>
          <button className="p-3 glass-card rounded-xl hover:border-[#00D7FF] transition-all">
            <Maximize2 className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* 360° Indicator */}
        <div className="absolute bottom-4 left-4 px-4 py-2 glass-card rounded-xl">
          <div className="flex items-center gap-2">
            <RotateCw className="w-4 h-4 text-[#00D7FF] animate-spin" style={{ animationDuration: '3s' }} />
            <span className="text-white text-sm">360° View</span>
          </div>
        </div>
      </div>

      {/* Thumbnail Gallery */}
      <div className="p-4 flex gap-3 overflow-x-auto">
        {car.images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${
              currentImageIndex === index
                ? 'border-[#00D7FF] scale-105'
                : 'border-transparent hover:border-white/30'
            }`}
          >
            <ImageWithFallback
              src={imageMap[image]}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
