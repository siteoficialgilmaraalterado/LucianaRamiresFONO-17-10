import { useEffect, useRef, useState } from 'react';
import { Brain, Mic, Heart, MessageCircle, Utensils } from 'lucide-react';

export default function Solutions() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleWhatsAppClick = () => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-16898276262/lead'
      });
    }
  };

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

  useEffect(() => {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setVisibleCards((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((card) => {
      if (card) {
        cardObserver.observe(card);
      }
    });

    return () => {
      cardRefs.current.forEach((card) => {
        if (card) {
          cardObserver.unobserve(card);
        }
      });
    };
  }, []);

  const solutions = [
    {
      icon: MessageCircle,
      image: 'https://i.ibb.co/6cfqpsDy/4.png',
      title: 'Desenvolvimento da Fala e Linguagem',
      description: 'Avaliação e tratamento de distúrbios da comunicação, incluindo atraso de linguagem, dificuldades de articulação e expressão verbal em todas as fases do desenvolvimento.',
    },
    {
      icon: Heart,
      image: 'https://i.ibb.co/MDDCGznZ/motrocidade.png',
      title: 'Motricidade Orofacial',
      description: 'Tratamento especializado das funções estomatognáticas, incluindo mastigação, respiração, sucção e outras funções relacionadas à musculatura facial e oral.',
    },
    {
      icon: Utensils,
      image: 'https://i.ibb.co/0jrGCjhy/5.png',
      title: 'Distúrbios de Deglutição',
      description: 'Avaliação e reabilitação de dificuldades alimentares e de deglutição, promovendo segurança e autonomia durante as refeições.',
    },
    {
      icon: Brain,
      image: 'https://i.ibb.co/gLYCH6kx/1.png',
      title: 'Estimulação Cognitiva',
      description: 'Intervenções focadas no desenvolvimento e aprimoramento de habilidades cognitivas como atenção, memória, raciocínio e funções executivas.',
    },
    {
      icon: Mic,
      image: 'https://i.ibb.co/C58zjDbt/voz.png',
      title: 'Terapia de Voz',
      description: 'Tratamento de alterações vocais, incluindo disfonias, nódulos, pólipos e outras condições que afetam a qualidade vocal.',
    },
  ];

  return (
    <section id="solucoes" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#9f7b8f] mb-6">
            Soluções Terapêuticas
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Oferecemos um conjunto completo de soluções especializadas em fonoaudiologia,
            sempre com foco no desenvolvimento integral e bem-estar de cada paciente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            const isEven = index % 2 === 0;
            const mobileAnimation = isEven ? 'fade-in-left-mobile' : 'fade-in-right-mobile';
            const isCardVisible = visibleCards.has(index);

            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`bg-gradient-to-br from-[#f8edea] to-[#ffffff] rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 ${
                  isCardVisible ? `md:fade-in-up ${mobileAnimation}` : 'opacity-0'
                }`}
              >
                <div className="mb-6">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-48 object-cover rounded-2xl shadow-md"
                  />
                </div>
                <h3 className="text-xl font-bold text-[#9f7b8f] mb-4">
                  {solution.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {solution.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className={`text-center mt-12 ${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          <a
            href="https://wa.me/5567984123612?text=Olá, gostaria de agendar uma consulta"
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="inline-block bg-[#9f7b8f] text-white px-8 py-4 rounded-full hover:bg-[#8a6a7d] transition-all shadow-lg hover:shadow-xl font-semibold text-lg"
          >
            Agendar Consulta
          </a>
        </div>
      </div>
    </section>
  );
}
