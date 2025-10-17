import { useEffect, useRef, useState } from 'react';

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const [visibleImages, setVisibleImages] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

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
    const imageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = imageRefs.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setVisibleImages((prev) => new Set(prev).add(index));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    imageRefs.current.forEach((img) => {
      if (img) {
        imageObserver.observe(img);
      }
    });

    return () => {
      imageRefs.current.forEach((img) => {
        if (img) {
          imageObserver.unobserve(img);
        }
      });
    };
  }, []);

  const testimonials = [
    {
      image: 'https://i.ibb.co/jd7j2s3/1.jpg',
      alt: 'Depoimento 1',
    },
    {
      image: 'https://i.ibb.co/yBXYNCB1/2.jpg',
      alt: 'Depoimento 2',
    },
    {
      image: 'https://i.ibb.co/LXsZW6rp/3.jpg',
      alt: 'Depoimento 3',
    },
    {
      image: 'https://i.ibb.co/0ptsj2Bk/4.jpg',
      alt: 'Depoimento 4',
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isVisible ? 'fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#9f7b8f] mb-6">
            Depoimentos
          </h2>
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Veja o que nossos pacientes e suas famílias têm a dizer sobre a experiência transformadora de cuidado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => {
            const isImageVisible = visibleImages.has(index);
            const isEven = index % 2 === 0;
            const mobileAnimation = isEven ? 'fade-in-left-mobile' : 'fade-in-right-mobile';

            return (
              <div
                key={index}
                ref={(el) => (imageRefs.current[index] = el)}
                className={`${
                  isImageVisible ? `md:fade-in-up ${mobileAnimation}` : 'opacity-0'
                }`}
              >
                <div className="bg-gradient-to-br from-[#fff8e9] to-[#f8edea] rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img
                    src={testimonial.image}
                    alt={testimonial.alt}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
