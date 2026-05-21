import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleBooking = () => {
    alert("Appointment Booking System will be integrated here!");
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-wider text-gold-500">LAKMÉ</span>
            <span className="font-sans text-sm tracking-widest text-zinc-400 mt-1 uppercase hidden sm:block">Salon Hoshiarpur</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium tracking-wide text-zinc-300 hover:text-gold-500 transition-colors">Services</a>
            <a href="#about" className="text-sm font-medium tracking-wide text-zinc-300 hover:text-gold-500 transition-colors">Why Us</a>
            <button 
              onClick={handleBooking}
              className="px-6 py-2.5 bg-gold-500 text-black text-sm font-semibold tracking-wide hover:bg-gold-400 transition-colors rounded-sm"
            >
              Book Now
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-300 hover:text-gold-500 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a 
              href="#services" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-gold-500"
            >
              Services
            </a>
            <a 
              href="#about" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-gold-500"
            >
              Why Choose Us
            </a>
            <button 
              onClick={() => {
                setIsOpen(false);
                handleBooking();
              }}
              className="w-full text-left mt-4 px-3 py-2 text-base font-bold text-gold-500"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
