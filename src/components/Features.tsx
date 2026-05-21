import { Star, CheckCircle2, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    title: "4.9 Rated on Google",
    icon: Star,
    description: "Trusted by hundreds of happy clients in Hoshiarpur for our exceptional service quality."
  },
  {
    title: "Expert Trainers & Stylists",
    icon: Trophy,
    description: "Our academy and salon are driven by industry veterans with global certifications."
  },
  {
    title: "100% Direct Bookings",
    icon: ShieldCheck,
    description: "Book directly through us with zero hidden fees and full transparency."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-royal-900 border-y border-rose-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-square overflow-hidden rounded-2xl relative z-10 border-4 border-royal-950 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop" 
                alt="Salon Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Design accents */}
            <div className="absolute -top-6 -left-6 w-3/4 h-full border-2 border-rose-500/20 rounded-2xl z-0"></div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-8 right-8 bg-white text-royal-950 p-6 rounded-xl shadow-xl z-20 max-w-[200px] border border-rose-100">
              <div className="flex text-rose-500 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="font-bold text-lg leading-tight mb-1">Premium Beauty</p>
              <p className="text-zinc-500 text-sm">Experience the difference.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-rose-400 font-sans tracking-[0.15em] text-sm uppercase mb-3 font-medium">Why Choose Us</h2>
            <h3 className="font-serif text-3xl md:text-5xl text-white leading-tight mb-8">
              The Crystal Standard of Excellence
            </h3>
            <p className="text-zinc-400 font-light leading-relaxed mb-10 text-lg">
              At Crystal Look, we blend artistic vision with premium techniques to deliver results that speak for themselves—whether you're transforming your look or launching your career.
            </p>
            
            <div className="space-y-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row items-start">
                  <div className="w-14 h-14 bg-royal-800 rounded-full flex items-center justify-center flex-shrink-0 text-rose-400 mb-4 sm:mb-0 sm:mr-6 border border-royal-600/30">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl mb-2">{feature.title}</h4>
                    <p className="text-zinc-400 font-light leading-relaxed text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
