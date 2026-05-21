import { motion } from 'motion/react';

interface HeroProps {
  onOpenBooking: (type: 'salon' | 'academy') => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <div className="relative pt-20 pb-32 flex content-center items-center justify-center min-h-[95vh] overflow-hidden">
      {/* Background Image Placeholder with Overlay */}
      <div 
        className="absolute top-0 w-full h-full bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2564&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-royal-950/80 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/40 to-royal-900/10" />
      </div>

      <div className="container relative mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-block border border-rose-500/50 rounded-full px-4 py-1 mb-8">
            <p className="text-rose-400 font-sans tracking-[0.2em] text-xs uppercase font-medium">
              Welcome to the Crystal Experience
            </p>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-8">
            Your Ultimate Destination for <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-white to-rose-500">
              Luxury Beauty & Training
            </span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-zinc-300 mb-12 font-light max-w-2xl mx-auto leading-relaxed">
            Discover transformative styling and world-class professional academy courses in the heart of Hoshiarpur.
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              onClick={() => onOpenBooking('salon')}
              className="px-8 py-4 text-sm font-bold tracking-wider text-royal-950 uppercase transition-colors duration-300 bg-white rounded-sm hover:bg-zinc-200"
            >
              Book Salon Appointment
            </button>
            <button 
              onClick={() => onOpenBooking('academy')}
              className="px-8 py-4 text-sm font-bold tracking-wider text-white uppercase transition-colors duration-300 bg-transparent border border-rose-500 rounded-sm hover:bg-rose-500/10"
            >
              Inquire for Academy
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
