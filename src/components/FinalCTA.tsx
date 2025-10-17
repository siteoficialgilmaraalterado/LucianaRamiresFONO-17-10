import { useEffect, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { trackConversion } from '../utils/analytics';

export default function FinalCTA() {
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

  const handleWhatsAppClick = () => {
    trackConversion();
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-[#9f7b8f] to-[#b88fa1]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center space-y-8 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <div className="inline-block bg-white/20 p-4 rounded-full mb-4">
            <MessageCircle className="text-white" size={48} />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Realize o sonho de se comunicar com mais clareza e confiança
          </h2>

          <p className="text-xl text-white/95 leading-relaxed max-w-2xl mx-auto">
            Dê o primeiro passo rumo a uma comunicação mais efetiva e uma vida com mais conexão.
            Agende sua consulta agora e descubra como podemos ajudar.
          </p>

          <a
            href="https://wa.me/5567984123612?text=Olá, gostaria de agendar minha consulta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="inline-block bg-white text-[#9f7b8f] px-10 py-5 rounded-full hover:bg-gray-50 transition-all shadow-2xl hover:shadow-3xl font-bold text-lg hover:-translate-y-1 duration-300"
          >
            Agendar Minha Consulta no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
