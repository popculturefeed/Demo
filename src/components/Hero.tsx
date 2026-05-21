import { motion } from 'motion/react';

export function Hero() {
  const handleBooking = () => {
    alert("Appointment Booking System will be integrated here!");
  };

  return (
    <div className="relative pt-20 pb-32 flex content-center items-center justify-center min-h-[90vh]">
      {/* Background Image Placeholder with Overlay */}
      <div 
        className="absolute top-0 w-full h-full bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      <div className="container relative mx-auto px-4 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-gold-500 font-sans tracking-[0.2em] text-sm md:text-base uppercase mb-6">
            Welcome to luxury
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
            Premium Beauty & <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              Grooming Services
            </span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-zinc-300 mb-12 font-light max-w-2xl mx-auto">
            Experience world-class styling and transformative beauty treatments in the heart of Hoshiarpur.
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <button 
              onClick={handleBooking}
              className="group relative inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-widest text-black uppercase transition-all duration-300 bg-gold-500 rounded-none hover:bg-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-black overflow-hidden"
            >
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
              <span className="relative">Book Appointment</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
