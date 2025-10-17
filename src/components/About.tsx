import { useEffect, useRef, useState } from 'react';
import { Brain, Zap, Heart, Mic } from 'lucide-react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleBadges, setVisibleBadges] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    const badgeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = badgeRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setVisibleBadges((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    badgeRefs.current.forEach((badge) => {
      if (badge) {
        badgeObserver.observe(badge);
      }
    });

    return () => {
      badgeRefs.current.forEach((badge) => {
        if (badge) {
          badgeObserver.unobserve(badge);
        }
      });
    };
  }, []);

  const badges = [
    { icon: Brain, text: 'Linguagem e Fala' },
    { icon: Heart, text: 'Motricidade Orofacial' },
    { icon: Zap, text: 'Distúrbios de Deglutição' },
    { icon: Mic, text: 'Reabilitação Vocal' },
  ];

  return (
    <section id="sobre" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
            <img
              src="https://i.postimg.cc/x80J0s8k/Um-pouco-sobre-mim-1-1.png"
              alt="Dra. Luciana Ramires"
              className="rounded-3xl w-full h-auto max-w-md mx-auto"
            />
          </div>

          <div className={`space-y-6 ${isVisible ? 'fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#9f7b8f]">
                Dra. Luciana Ramires
              </h2>
              <p className="text-lg text-[#9f7b8f] font-medium mt-2">
                +25 anos de experiência
              </p>
              <p className="text-base text-gray-700 mt-3 leading-relaxed">
                Dra. Luciana Ramires foi eleita a melhor médica da cidade Campo Grande MS na área de Fonoaudiologia e Neurologia.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  <span className="font-semibold text-[#9f7b8f]">Fonoaudióloga Especialista</span>
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  CRFa 5-2093-6
                </p>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                Especialista em Fonoaudiologia com ampla experiência em distúrbios da comunicação,
                motricidade orofacial e dificuldades de deglutição. Atua com avaliações e intervenções
                terapêuticas baseadas em evidências científicas, sempre visando o melhor resultado funcional.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              {badges.map((badge, index) => {
                const Icon = badge.icon;
                const isEven = index % 2 === 0;
                const mobileAnimation = isEven ? 'fade-in-left-mobile' : 'fade-in-right-mobile';
                const isBadgeVisible = visibleBadges.has(index);

                return (
                  <div
                    key={index}
                    ref={(el) => (badgeRefs.current[index] = el)}
                    className={`flex items-center gap-3 bg-gradient-to-br from-[#f8edea] to-[#fff8e9] p-4 rounded-2xl shadow-md hover:shadow-lg transition-all ${
                      isBadgeVisible ? `md:fade-in-up ${mobileAnimation}` : 'opacity-0'
                    }`}
                  >
                    <div className="bg-[#9f7b8f] p-2.5 rounded-xl">
                      <Icon className="text-white" size={20} />
                    </div>
                    <span className="text-gray-800 font-medium text-sm">
                      {badge.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
