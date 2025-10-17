import { useEffect, useRef, useState } from 'react';
import { trackConversion } from '../utils/analytics';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    trackConversion();
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center pt-20"
      style={{
        backgroundImage: 'url(https://i.ibb.co/twV8rqns/background-sess-o-1-CORRETO.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Fonoaudióloga Especialista
              <span className="block text-2xl md:text-3xl mt-4 text-[#f8edea]">
                em Campo Grande – MS
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/95 leading-relaxed">
              Avaliação acolhedora, plano personalizado e acompanhamento contínuo com foco em resultados funcionais.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="https://wa.me/5567984123612?text=Olá, gostaria de agendar minha consulta"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="bg-[#9f7b8f] text-white px-8 py-4 rounded-full hover:bg-[#8a6a7d] transition-all shadow-lg hover:shadow-xl font-semibold text-center text-lg"
              >
                Quero Agendar Minha Consulta
              </a>
              <button
                onClick={() => scrollToSection('solucoes')}
                className="bg-white text-[#9f7b8f] px-8 py-4 rounded-full hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl font-semibold text-lg"
              >
                Ver Soluções
              </button>
            </div>
          </div>

          <div className={`flex justify-center ${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <img
              src="https://i.ibb.co/tMbJ1bMq/Foto-Dra-Luciana-Ramires.png"
              alt="Dra. Luciana Ramires"
              className="rounded-3xl max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
