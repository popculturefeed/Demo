import { MapPin, Phone, Instagram, Facebook, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-zinc-950 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <span className="font-serif text-2xl font-bold tracking-wider text-gold-500 block mb-6">LAKMÉ</span>
            <p className="text-zinc-400 font-light leading-relaxed mb-6">
              Setting the standard for premium beauty, grooming, and bridal services in Hoshiarpur since defining sheer luxury.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium tracking-wider uppercase text-sm mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-zinc-400">
                <MapPin className="w-5 h-5 mr-3 text-gold-500 flex-shrink-0" />
                <span className="font-light">SCO 14, Main Market, Model Town,<br/>Hoshiarpur, Punjab 146001</span>
              </li>
              <li className="flex items-center text-zinc-400">
                <Phone className="w-5 h-5 mr-3 text-gold-500" />
                <span className="font-light">+91 98765 43210</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium tracking-wider uppercase text-sm mb-6">Hours</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-zinc-400">
                <Clock className="w-5 h-5 mr-3 text-gold-500 flex-shrink-0" />
                <div className="font-light space-y-2">
                  <p className="flex justify-between w-full"><span className="text-zinc-300">Mon - Sat:</span> 10:00 AM - 8:00 PM</p>
                  <p className="flex justify-between w-full"><span className="text-zinc-300">Sunday:</span> 10:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium tracking-wider uppercase text-sm mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-zinc-400 hover:text-gold-500 transition-colors font-light">Our Services</a></li>
              <li><a href="#about" className="text-zinc-400 hover:text-gold-500 transition-colors font-light">Why Choose Us</a></li>
              <li><button onClick={() => alert('Appointment Booking System will be integrated here!')} className="text-zinc-400 hover:text-gold-500 transition-colors font-light">Book Online</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-zinc-500 text-sm font-light text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Lakmé Salon Hoshiarpur. All rights reserved.
          </p>
          <p className="text-zinc-600 text-sm italic font-serif">
            This is a concept demo created by TheNextGenWeb.
          </p>
        </div>
      </div>
    </footer>
  );
}
