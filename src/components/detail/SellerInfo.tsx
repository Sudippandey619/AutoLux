import { motion } from 'motion/react';
import { MapPin, Star, Shield, Award } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function SellerInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl p-6"
    >
      <h3 className="text-white mb-4">Seller Information</h3>
      
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00D7FF] to-[#8A2BE2] flex items-center justify-center">
          <span className="text-2xl">👤</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-white">Premium Auto Dealer</h4>
            <Shield className="w-4 h-4 text-[#00D7FF]" />
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1 text-gray-400">
              <Star className="w-4 h-4 text-[#8A2BE2] fill-[#8A2BE2]" />
              <span>4.9 (248 reviews)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <MapPin className="w-4 h-4" />
        <span>San Francisco, CA</span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-white/5 rounded-xl">
          <div className="text-2xl text-gradient mb-1">150+</div>
          <div className="text-xs text-gray-400">Cars Sold</div>
        </div>
        <div className="text-center p-3 bg-white/5 rounded-xl">
          <div className="text-2xl text-gradient mb-1">98%</div>
          <div className="text-xs text-gray-400">Satisfaction</div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Award className="w-4 h-4 text-[#00D7FF]" />
          <span>Verified Dealer</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-300">
          <Shield className="w-4 h-4 text-[#00D7FF]" />
          <span>Money Back Guarantee</span>
        </div>
      </div>
    </motion.div>
  );
}
