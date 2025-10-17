import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import UnderstandingNeeds from '../components/UnderstandingNeeds';
import Solutions from '../components/Solutions';
import PatientJourney from '../components/PatientJourney';
import Testimonials from '../components/Testimonials';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';

export default function Home() {
  const handleFloatingWhatsAppClick = () => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-16898276262/lead'
      });
    }
  };

  return (
    <>
      <Header />
      <Hero />
      <About />
      <UnderstandingNeeds />
      <Solutions />
      <PatientJourney />
      <Testimonials />
      <FinalCTA />
      <Footer />

      <a
        href="https://wa.me/5567984123612?text=Olá, gostaria de agendar uma consulta"
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleFloatingWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 transition-transform hover:scale-110"
      >
        <img
          src="https://i.ibb.co/JjXNNxvs/cone-whatsapp.png"
          alt="WhatsApp"
          className="w-16 h-16 drop-shadow-lg"
        />
      </a>
    </>
  );
}
