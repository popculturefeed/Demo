import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: 'salon' | 'academy';
}

export function BookingModal({ isOpen, onClose, defaultType = 'salon' }: BookingModalProps) {
  const [type, setType] = useState<'salon' | 'academy'>(defaultType);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reset to defaultType when opened
  if (!isOpen && isSubmitted) {
    setTimeout(() => setIsSubmitted(false), 300);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
      setIsSubmitted(false);
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-royal-950/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-royal-900 border border-rose-500/30 shadow-2xl p-6 sm:p-8 rounded-sm overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {isSubmitted ? (
              <div className="py-12 text-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-rose-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </motion.div>
                <h3 className="text-2xl font-serif text-white mb-2">Request Received!</h3>
                <p className="text-zinc-400">Our team will contact you shortly to confirm your {type === 'salon' ? 'appointment' : 'academy slot'}.</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white mb-2">
                    {type === 'salon' ? 'Book Appointment' : 'Join Academy'}
                  </h3>
                  <p className="text-zinc-400 text-sm">Fill in your details and we'll get back to you.</p>
                </div>

                <div className="flex p-1 bg-royal-950 rounded-sm mb-6">
                  <button 
                    type="button"
                    onClick={() => setType('salon')}
                    className={`flex-1 py-2 text-sm font-medium transition-colors ${type === 'salon' ? 'bg-rose-500 text-white' : 'text-zinc-400 hover:text-white'}`}
                  >
                    Salon Service
                  </button>
                  <button 
                    type="button"
                    onClick={() => setType('academy')}
                    className={`flex-1 py-2 text-sm font-medium transition-colors ${type === 'academy' ? 'bg-rose-500 text-white' : 'text-zinc-400 hover:text-white'}`}
                  >
                    Academy Course
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1">Full Name</label>
                    <input required type="text" className="w-full bg-royal-950 border border-royal-800 rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-rose-500 transition-colors" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1">Phone Number</label>
                    <input required type="tel" className="w-full bg-royal-950 border border-royal-800 rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-rose-500 transition-colors" placeholder="+91 90000 00000" />
                  </div>
                  {type === 'salon' ? (
                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-1">Service Required</label>
                      <select required className="w-full bg-royal-950 border border-royal-800 rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-rose-500 transition-colors">
                        <option value="">Select a service...</option>
                        <option value="hair">Hair Makeover / Cut / Color</option>
                        <option value="bridal">Premium Bridal Makeup</option>
                        <option value="skin">Skin Treatments / Facial</option>
                        <option value="other">Other Service</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-zinc-300 mb-1">Course of Interest</label>
                      <select required className="w-full bg-royal-950 border border-royal-800 rounded-sm px-4 py-2.5 text-white focus:outline-none focus:border-rose-500 transition-colors">
                        <option value="">Select a course...</option>
                        <option value="hair-pro">Advanced Hair Styling</option>
                        <option value="makeup-master">Professional Makeup Artistry</option>
                        <option value="cosmetology">Complete Cosmetology Diploma</option>
                      </select>
                    </div>
                  )}
                  <div className="pt-4">
                    <button type="submit" className="w-full bg-white text-royal-950 hover:bg-zinc-200 font-bold py-3 px-4 rounded-sm transition-colors text-sm uppercase tracking-wider">
                      Submit Request
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}