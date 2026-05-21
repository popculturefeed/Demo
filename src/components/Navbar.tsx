import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onOpenBooking: (type: 'salon' | 'academy') => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-royal-950/80 backdrop-blur-md border-b border-rose-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex flex-col justify-center">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-wider text-rose-500">CRYSTAL LOOK</span>
            <span className="font-sans text-[10px] md:text-xs tracking-widest text-zinc-400 uppercase">Salon & Academy Hoshiarpur</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium tracking-wide text-zinc-300 hover:text-rose-500 transition-colors">Home</a>
            <a href="#services" className="text-sm font-medium tracking-wide text-zinc-300 hover:text-rose-500 transition-colors">Salon Services</a>
            <a href="#academy" className="text-sm font-medium tracking-wide text-zinc-300 hover:text-rose-500 transition-colors">Academy</a>
            <button 
              onClick={() => onOpenBooking('salon')}
              className="px-6 py-2.5 bg-rose-500 text-white text-sm font-semibold tracking-wide hover:bg-rose-400 transition-colors rounded-sm"
            >
              Book Now
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-300 hover:text-rose-500 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-royal-900 border-b border-rose-500/20">
          <div className="px-2 pt-2 pb-5 space-y-1 sm:px-3">
            <a 
              href="#" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-rose-500"
            >
              Home
            </a>
            <a 
              href="#services" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-rose-500"
            >
              Salon Services
            </a>
            <a 
              href="#academy" 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-zinc-300 hover:text-rose-500"
            >
              Academy
            </a>
            <button 
              onClick={() => {
                setIsOpen(false);
                onOpenBooking('salon');
              }}
              className="w-full text-left mt-4 px-3 py-2 text-base font-bold text-rose-500"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
