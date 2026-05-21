import { motion } from 'motion/react';
import { Scissors, Sparkles, Droplets } from 'lucide-react';

const services = [
  {
    title: "Hair Styling",
    description: "Precision cuts, luxurious blowouts, and advanced color treatments tailored to your unique features and lifestyle.",
    price: "Starting at ₹999",
    icon: Scissors,
    image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Bridal Makeup",
    description: "Flawless, HD makeup for your special day ensuring you look breathtaking from every angle, all day long.",
    price: "Starting at ₹15,000",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Nail Artistry",
    description: "Premium manicures, dip powders, and intricate nail art extensions using top-tier international products.",
    price: "Starting at ₹799",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=600&auto=format&fit=crop"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 font-sans tracking-widest text-sm uppercase mb-3">Our Expertise</h2>
          <h3 className="font-serif text-3xl md:text-5xl text-white">Signature Services</h3>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative flex flex-col bg-black border border-white/5 hover:border-gold-500/30 transition-colors duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out -grayscale" 
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <service.icon className="text-gold-500 w-8 h-8 mb-6" strokeWidth={1} />
                <h4 className="font-serif text-2xl text-white mb-3">{service.title}</h4>
                <p className="text-zinc-400 font-light leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                <div className="pt-6 border-t border-white/10 mt-auto flex items-center justify-between">
                  <span className="text-gold-500 font-medium tracking-wide text-sm">
                    {service.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
