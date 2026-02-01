import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/mockData';
import { imageMap } from '../../utils/imageMap';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export default function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-gradient mb-4">What Our Customers Say</h2>
        <p className="text-xl text-gray-400">
          Join thousands of satisfied car buyers and sellers
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="glass-card rounded-3xl p-8 relative"
          >
            <Quote className="absolute top-6 right-6 w-12 h-12 text-[#00D7FF]/20" />
            
            <div className="flex items-center gap-4 mb-6">
              <ImageWithFallback
                src={imageMap[testimonial.image]}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#00D7FF]"
              />
              <div>
                <h4 className="text-white">{testimonial.name}</h4>
                <p className="text-sm text-gray-400">{testimonial.role}</p>
              </div>
            </div>

            <div className="flex gap-1 mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#8A2BE2] fill-[#8A2BE2]" />
              ))}
            </div>

            <p className="text-gray-300">{testimonial.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
