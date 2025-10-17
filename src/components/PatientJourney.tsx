import { useEffect, useRef, useState } from 'react';
import { Calendar, FileSearch, ClipboardList, RefreshCw } from 'lucide-react';

export default function PatientJourney() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = stepRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setVisibleSteps((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    stepRefs.current.forEach((step) => {
      if (step) {
        stepObserver.observe(step);
      }
    });

    return () => {
      stepRefs.current.forEach((step) => {
        if (step) {
          stepObserver.unobserve(step);
        }
      });
    };
  }, []);

  const steps = [
    {
      number: '01',
      icon: Calendar,
      title: 'Consulta inicial para avaliação completa',
      description: 'Realizamos uma avaliação detalhada para compreender as necessidades específicas e estabelecer um diagnóstico preciso.',
    },
    {
      number: '02',
      icon: ClipboardList,
      title: 'Plano de ação personalizado',
      description: 'Desenvolvemos um plano terapêutico único, adaptado às necessidades e objetivos de cada paciente e família.',
    },
    {
      number: '03',
      icon: FileSearch,
      title: 'Definição do tratamento ideal',
      description: 'Selecionamos as melhores estratégias e recursos terapêuticos baseados em evidências científicas e na realidade de cada caso.',
    },
    {
      number: '04',
      icon: RefreshCw,
      title: 'Retorno e acompanhamento contínuo',
      description: 'Realizamos reavaliações periódicas para ajustar o plano terapêutico e garantir resultados consistentes e duradouros.',
    },
  ];

  return (
    <section id="jornada" ref={sectionRef} className="py-20 bg-gradient-to-br from-[#fff8e9] to-[#f8edea]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#9f7b8f] mb-6">
            Jornada do Paciente
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Um caminho cuidadosamente estruturado para garantir os melhores resultados e uma experiência acolhedora em cada etapa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;
            const mobileAnimation = isEven ? 'fade-in-left-mobile' : 'fade-in-right-mobile';
            const isStepVisible = visibleSteps.has(index);

            return (
              <div
                key={index}
                ref={(el) => (stepRefs.current[index] = el)}
                className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all ${
                  isStepVisible ? `md:fade-in-up ${mobileAnimation}` : 'opacity-0'
                }`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-5xl font-bold text-[#9f7b8f]/20">
                    {step.number}
                  </span>
                  <div className="bg-gradient-to-br from-[#9f7b8f] to-[#b88fa1] p-3 rounded-xl shadow-md">
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#9f7b8f] mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
