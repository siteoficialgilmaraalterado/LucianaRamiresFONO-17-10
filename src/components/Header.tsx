import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { trackConversion } from '../utils/analytics';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleWhatsAppClick = () => {
    trackConversion();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#fff8e9] shadow-md' : 'bg-[#fff8e9]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection('inicio')}
            className="flex items-center gap-3 focus:outline-none"
          >
            <img
              src="https://i.ibb.co/Hppx9mzw/Logo-Site.jpg"
              alt="Logo Dra. Luciana Ramires"
              className="h-16 w-auto object-contain cursor-pointer"
            />
          </button>

          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('solucoes')}
              className="text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Soluções
            </button>
            <button
              onClick={() => scrollToSection('jornada')}
              className="text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Jornada
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Contato
            </button>
            <a
              href="https://wa.me/5567984123612?text=Olá, gostaria de agendar uma consulta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="bg-[#9f7b8f] text-white px-6 py-2.5 rounded-full hover:bg-[#8a6a7d] transition-all shadow-md hover:shadow-lg font-medium"
            >
              Agendar Consulta
            </a>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#fff8e9] border-t border-gray-200">
          <nav className="flex flex-col px-4 py-4 gap-3">
            <button
              onClick={() => scrollToSection('inicio')}
              className="text-left py-2 text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className="text-left py-2 text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('solucoes')}
              className="text-left py-2 text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Soluções
            </button>
            <button
              onClick={() => scrollToSection('jornada')}
              className="text-left py-2 text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Jornada
            </button>
            <button
              onClick={() => scrollToSection('contato')}
              className="text-left py-2 text-gray-700 hover:text-[#9f7b8f] transition-colors font-medium"
            >
              Contato
            </button>
            <a
              href="https://wa.me/5567984123612?text=Olá, gostaria de agendar uma consulta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="bg-[#9f7b8f] text-white px-6 py-2.5 rounded-full hover:bg-[#8a6a7d] transition-all text-center mt-2 font-medium"
            >
              Agendar Consulta
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
