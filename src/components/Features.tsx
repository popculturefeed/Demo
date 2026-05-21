import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    title: "Expert Stylists",
    description: "Our certified professionals are trained in the latest global trends and techniques."
  },
  {
    title: "Premium Products",
    description: "We exclusively use high-end, cruelty-free luxury brands for skin and hair care."
  },
  {
    title: "Zero Booking Fees",
    description: "Transparent pricing with no hidden charges when you schedule an appointment."
  }
];

export function Features() {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold-500 font-sans tracking-widest text-sm uppercase mb-3">The Lakmé Standard</h2>
            <h3 className="font-serif text-3xl md:text-5xl text-white leading-tight mb-8">
              Why Choose Us For Your Beauty Journey
            </h3>
            <p className="text-zinc-400 font-light leading-relaxed mb-10 text-lg">
              We believe beauty is highly personal. Our salon is designed as a sanctuary where modern techniques meet timeless elegance. Every detail is curated to provide you with a relaxing, transformative experience.
            </p>
            
            <ul className="space-y-6">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <CheckCircle2 className="text-gold-500 w-6 h-6 mt-0.5 flex-shrink-0" />
                  <div className="ml-4">
                    <h4 className="text-white font-medium text-lg mb-1">{feature.title}</h4>
                    <p className="text-zinc-400 font-light leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm relative z-10 border border-white/10 p-2">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop" 
                alt="Salon Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Design accents */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-gold-500/30 z-0"></div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border border-gold-500/30 z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
