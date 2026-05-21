import { MapPin, Phone, Instagram, Facebook, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-royal-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1 border-r border-royal-800 pr-8">
            <span className="font-serif text-2xl font-bold tracking-wider text-rose-500 block mb-6">CRYSTAL LOOK</span>
            <p className="text-zinc-400 font-light leading-relaxed mb-8 text-sm">
              Your definitive destination for exquisite beauty treatments and elite academy training, empowering the next generation of stylists.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-royal-800 flex items-center justify-center text-zinc-400 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-royal-800 flex items-center justify-center text-zinc-400 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif tracking-wider text-lg mb-6">Location</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-zinc-400">
                <MapPin className="w-5 h-5 mr-3 text-rose-500 flex-shrink-0 mt-0.5" />
                <span className="font-light text-sm">Govt College Rd,<br/>near Gupta Skin Care Center,<br/>Hoshiarpur, Punjab</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif tracking-wider text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-zinc-400">
                <Phone className="w-5 h-5 mr-3 text-rose-500" />
                <span className="font-light text-sm">+91 90000 00000</span>
              </li>
              <li className="flex items-center text-zinc-400">
                <Mail className="w-5 h-5 mr-3 text-rose-500" />
                <span className="font-light text-sm">hello@crystallook.in</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif tracking-wider text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#services" className="text-zinc-400 hover:text-rose-400 transition-colors font-light">Salon Services</a></li>
              <li><a href="#academy" className="text-zinc-400 hover:text-rose-400 transition-colors font-light">Academy Courses</a></li>
              <li><button className="text-zinc-400 hover:text-rose-400 transition-colors font-light">Book Online</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-royal-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-zinc-500 text-sm font-light text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Crystal Look Salon & Academy. All rights reserved.
          </p>
          <p className="text-zinc-500 text-sm italic font-serif">
            This is a concept demo created by TheNextGenWeb.
          </p>
        </div>
      </div>
    </footer>
  );
}
