import { motion } from 'motion/react';
import { Shield, Award, Users, CheckCircle } from 'lucide-react';

const badges = [
  { icon: Shield, text: 'Certified Vehicles', color: '#00D7FF' },
  { icon: Award, text: 'Quality Assured', color: '#8A2BE2' },
  { icon: Users, text: '50K+ Happy Customers', color: '#00D7FF' },
  { icon: CheckCircle, text: 'Verified Sellers', color: '#8A2BE2' }
];

export default function TrustBadges() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="glass-card rounded-3xl p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.text}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${badge.color}20, ${badge.color}10)`,
                  border: `1px solid ${badge.color}40`
                }}
              >
                <badge.icon className="w-8 h-8" style={{ color: badge.color }} />
              </div>
              <p className="text-white">{badge.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
