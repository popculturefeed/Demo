import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesAndAcademy } from './components/ServicesAndAcademy';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'salon' | 'academy'>('salon');

  const handleOpenBooking = (type: 'salon' | 'academy') => {
    setModalType(type);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-royal-950 font-sans">
      <Navbar onOpenBooking={handleOpenBooking} />
      <main>
        <Hero onOpenBooking={handleOpenBooking} />
        <ServicesAndAcademy onOpenBooking={handleOpenBooking} />
        <Features />
      </main>
      <Footer />
      <BookingModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultType={modalType}
      />
    </div>
  );
}
