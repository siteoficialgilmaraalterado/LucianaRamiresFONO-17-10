import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Heart, FileText, Users } from 'lucide-react';

export default function UnderstandingNeeds() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleFeatures, setVisibleFeatures] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const featureRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    const featureObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = featureRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setVisibleFeatures((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    featureRefs.current.forEach((feature) => {
      if (feature) {
        featureObserver.observe(feature);
      }
    });

    return () => {
      featureRefs.current.forEach((feature) => {
        if (feature) {
          featureObserver.unobserve(feature);
        }
      });
    };
  }, []);

  const features = [
    {
      icon: CheckCircle,
      title: 'Avaliação criteriosa baseada em evidências',
      description: 'Utilizamos protocolos cientificamente validados para compreender as necessidades específicas de cada paciente.',
    },
    {
      icon: FileText,
      title: 'Plano terapêutico único para cada necessidade',
      description: 'Desenvolvemos estratégias personalizadas que respeitam o ritmo e as particularidades de cada paciente.',
    },
    {
      icon: Users,
      title: 'Acompanhamento contínuo e reavaliações',
      description: 'Realizamos reavaliações periódicas para monitorar o progresso e ajustar o plano terapêutico conforme necessário.',
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-[#f8edea] to-[#ffffff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#9f7b8f] mb-6">
            Entendendo as Necessidades do Paciente
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Sabemos que cada paciente tem seu próprio ritmo e que as preocupações da família são reais e importantes.
            Nossa abordagem é acolhedora, respeitosa e focada em resultados funcionais que façam diferença no dia a dia.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;
            const mobileAnimation = isEven ? 'fade-in-left-mobile' : 'fade-in-right-mobile';
            const isFeatureVisible = visibleFeatures.has(index);

            return (
              <div
                key={index}
                ref={(el) => (featureRefs.current[index] = el)}
                className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all ${
                  isFeatureVisible ? `md:fade-in-up ${mobileAnimation}` : 'opacity-0'
                }`}
              >
                <div className="bg-gradient-to-br from-[#9f7b8f] to-[#b88fa1] w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#9f7b8f] mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
