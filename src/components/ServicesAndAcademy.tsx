import { motion } from 'motion/react';
import { Sparkles, Scissors, Droplets, BookOpen, GraduationCap } from 'lucide-react';
import { useState } from 'react';

const salonServices = [
  {
    title: "Hair Makeovers",
    description: "Balayage, keratin treatments, global highlights, and precision luxury cuts tailored for you.",
    price: "From ₹1,499",
    icon: Scissors,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Premium Bridal Makeup",
    description: "Flawless HD & Airbrush bridal makeup to make you the star of your special day.",
    price: "From ₹12,000",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Signature Skin Treatments",
    description: "HydraFacial, advanced peels, and deep rejuvenation therapies for glowing skin.",
    price: "From ₹2,499",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=600&auto=format&fit=crop"
  }
];

const academyCourses = [
  {
    title: "Advanced Hair Styling",
    batch: "Next Batch: Next Month 15th",
    description: "Master modern coloring, cutting techniques, and chemical texturizing in a hands-on environment.",
    icon: Scissors,
  },
  {
    title: "Professional Makeup Artistry",
    batch: "Next Batch: Ongoing Enrollment",
    description: "Learn HD, Airbrush, Bridal, and Editorial makeup from certified master artists.",
    icon: Sparkles,
  },
  {
    title: "Diploma in Cosmetology",
    batch: "Duration: 6 Months",
    description: "Complete professional training covering hair, skin, makeup, and nail art.",
    icon: GraduationCap,
  }
];

interface ServicesAndAcademyProps {
  onOpenBooking: (type: 'salon' | 'academy') => void;
}

export function ServicesAndAcademy({ onOpenBooking }: ServicesAndAcademyProps) {
  const [activeTab, setActiveTab] = useState<'salon'|'academy'>('salon');

  return (
    <section className="py-24 bg-royal-950 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="services">
        <div className="text-center mb-12">
          <h2 className="text-rose-400 font-sans tracking-[0.15em] text-sm uppercase mb-3 font-medium">Explore</h2>
          <h3 className="font-serif text-3xl md:text-5xl text-white">Our Offerings</h3>
        </div>

        {/* Custom Tabs */}
        <div className="flex justify-center mb-16">
          <div className="bg-royal-900 border border-royal-800 p-1 rounded-full flex flex-col sm:flex-row gap-2 max-w-md w-full">
            <button 
              onClick={() => setActiveTab('salon')}
              className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold tracking-wide transition-all ${
                activeTab === 'salon' ? 'bg-white text-royal-950 shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Salon Services
            </button>
            <button 
              onClick={() => setActiveTab('academy')}
              className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold tracking-wide transition-all ${
                activeTab === 'academy' ? 'bg-white text-royal-950 shadow-md' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Academy Courses
            </button>
          </div>
        </div>

        {/* Salon Services Grid */}
        {activeTab === 'salon' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 p-1">
            {salonServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-royal-900/50 hover:bg-royal-900 border border-rose-500/10 hover:border-rose-500/30 transition-all duration-300 rounded-2xl overflow-hidden shadow-lg flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <div className="absolute inset-0 bg-royal-950/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-in-out" 
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="w-12 h-12 bg-royal-800 rounded-xl flex items-center justify-center mb-6 text-rose-400">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-2xl text-white mb-3">{service.title}</h4>
                  <p className="text-zinc-400 font-light leading-relaxed mb-8 flex-grow text-sm">
                    {service.description}
                  </p>
                  <div className="pt-6 border-t border-royal-800 flex items-center justify-between">
                    <span className="text-rose-400 font-medium tracking-wide text-sm">
                      {service.price}
                    </span>
                    <button 
                      onClick={() => onOpenBooking('salon')}
                      className="text-white hover:text-rose-400 text-sm font-semibold tracking-wider transition-colors"
                    >
                      BOOK NOW &rarr;
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Academy Courses List */}
        {activeTab === 'academy' && (
          <div className="max-w-4xl mx-auto space-y-6" id="academy">
            {academyCourses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col sm:flex-row items-start sm:items-center p-6 border border-royal-800 bg-royal-900/30 rounded-2xl hover:bg-royal-900 hover:border-rose-500/30 transition-all"
              >
                <div className="w-16 h-16 bg-royal-800 rounded-xl flex items-center justify-center flex-shrink-0 text-rose-400 mb-4 sm:mb-0 sm:mr-6">
                  <course.icon className="w-8 h-8" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-serif text-xl sm:text-2xl text-white mb-2">{course.title}</h4>
                  <p className="text-zinc-400 text-sm mb-3 max-w-xl leading-relaxed">{course.description}</p>
                  <span className="inline-block bg-royal-950 text-rose-300 border border-royal-800 text-xs px-3 py-1 rounded-full font-medium">
                    {course.batch}
                  </span>
                </div>
                <div className="mt-6 sm:mt-0 sm:ml-6 flex-shrink-0">
                  <button 
                     onClick={() => onOpenBooking('academy')}
                    className="px-6 py-3 bg-white text-royal-950 text-sm font-bold tracking-wider hover:bg-rose-100 transition-colors rounded-sm w-full sm:w-auto"
                  >
                    JOIN BATCH
                  </button>
                </div>
              </motion.div>
            ))}
            <div className="text-center pt-8">
              <p className="text-zinc-400 text-sm font-light">
                <BookOpen className="w-4 h-4 inline-block mr-2 mb-1" />
                All courses include certification and placement assistance.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}