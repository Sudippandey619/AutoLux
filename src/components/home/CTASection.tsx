import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button'; 

export default function CTASection() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative glass-card rounded-3xl p-12 md:p-16 overflow-hidden"
      >
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D7FF]/20 via-transparent to-[#8A2BE2]/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00D7FF]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8A2BE2]/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00D7FF]/20 to-[#8A2BE2]/20 border border-[#00D7FF]/30 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-[#00D7FF]" />
              <span className="text-[#00D7FF] text-sm">AI-Powered Platform</span>
            </div>

            <h2 className="text-gradient mb-6">
              Ready to Find Your Perfect Car?
            </h2>
            
            <p className="text-xl text-gray-300 mb-8">
              Experience the future of car trading with our AI assistant, 3D visualization, 
              and seamless buying process.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/listings">
                <Button
                  variant="primary"
                  size="lg"
                  glow
                  icon={<ArrowRight className="w-5 h-5" />}
                  iconPosition="right"
                >
                  Browse All Cars
                </Button>
              </Link>
              <Link to="/sell">
                <Button variant="outline" size="lg">
                  Sell Your Car Now
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
