import { useParams } from 'react-router-dom';
import { mockCars } from '../../data/mockData';
import { motion } from 'motion/react';
import { ArrowLeft, Heart, Share2, Phone, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button'; // ✅ correct
import Car360Viewer from '../detail/Car360Viewer';
import CarSpecs from '../detail/CarSpecs';
import CarFeatures from '../detail/CarFeatures';
import FinanceCalculator from '../detail/FinanceCalculator';
import ComparisonTool from '../detail/ComparisonTool';
import SellerInfo from '../detail/SellerInfo';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import LoginModal from '../auth/LoginModal';

interface CarDetailPageProps {
  onOpenAI: () => void;
}

export default function CarDetailPage({ onOpenAI }: CarDetailPageProps) {
  const { id } = useParams();
  const car = mockCars.find((c) => c.id === id);
  const [isLiked, setIsLiked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleAuthRequired = (action: () => void) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    action();
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleContact = () => {
    alert('Contact seller feature coming soon!');
  };

  const handleMakeOffer = () => {
    alert('Make offer feature coming soon!');
  };

  const handleBuyNow = () => {
    alert('Buy now feature coming soon!');
  };

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">Car not found</h2>
          <Link to="/listings">
            <Button>Back to Listings</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link to="/listings">
          <motion.button
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Listings
          </motion.button>
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-gradient mb-2">
              {car.brand} {car.model}
            </h1>
            <p className="text-xl text-gray-400">{car.year} • {car.color}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleAuthRequired(handleLike)}
              className="p-3 glass-card rounded-xl hover:border-[#00D7FF] transition-all"
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-white'}`} />
            </button>
            <button className="p-3 glass-card rounded-xl hover:border-[#00D7FF] transition-all">
              <Share2 className="w-5 h-5 text-white" />
            </button>
            <div className="text-3xl text-white px-6 py-3 glass-card rounded-xl">
              ${car.price.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <Car360Viewer car={car} />
            <CarSpecs car={car} />
            <CarFeatures car={car} />
            <ComparisonTool currentCar={car} />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <FinanceCalculator price={car.price} />
            <SellerInfo />
            
            {/* Action Buttons */}
            <div className="glass-card rounded-3xl p-6 space-y-3 sticky top-24">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                glow
                onClick={() => handleAuthRequired(handleBuyNow)}
              >
                Buy Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => handleAuthRequired(handleMakeOffer)}
              >
                Make an Offer
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full"
                icon={<MessageSquare className="w-5 h-5" />}
                onClick={onOpenAI}
              >
                Chat with AI Assistant
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="w-full"
                icon={<Phone className="w-5 h-5" />}
                onClick={() => handleAuthRequired(handleContact)}
              >
                Contact Seller
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom CTA (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden glass-card border-t border-white/10 p-4 flex gap-3 z-40">
        <Button variant="outline" className="flex-1">
          Make Offer
        </Button>
        <Button variant="primary" className="flex-1" glow>
          Buy Now
        </Button>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </div>
  );
}