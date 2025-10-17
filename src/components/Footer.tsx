import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackConversion } from '../utils/analytics';

export default function Footer() {
  const handleWhatsAppClick = () => {
    trackConversion();
  };

  return (
    <footer id="contato" className="bg-[#fff8e9] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://i.ibb.co/Hppx9mzw/Logo-Site.jpg"
                alt="Logo Dra. Luciana Ramires"
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="text-gray-700 leading-relaxed">
              Transformando comunicação em conexão há mais de 25 anos.
            </p>
            <p className="text-sm text-gray-600">
              CRFa 5-2093-6
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#9f7b8f]">
              Localização
            </h4>
            <div className="flex items-start gap-3">
              <MapPin className="text-[#9f7b8f] flex-shrink-0 mt-1" size={20} />
              <p className="text-gray-700">
                Rua Paraíba, 967<br />
                Jardim dos Estados<br />
                Campo Grande, MS<br />
                CEP 79020-050
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#9f7b8f]">
              Contato
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/5567984123612"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex items-center gap-3 text-gray-700 hover:text-[#9f7b8f] transition-colors"
              >
                <Phone size={20} />
                <span>(67) 98412-3612</span>
              </a>
              <a
                href="mailto:fga_luciana@hotmail.com"
                className="flex items-center gap-3 text-gray-700 hover:text-[#9f7b8f] transition-colors"
              >
                <Mail size={20} />
                <span>fga_luciana@hotmail.com</span>
              </a>
              <a
                href="https://instagram.com/dralucianamires"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-[#9f7b8f] transition-colors"
              >
                <Instagram size={20} />
                <span>@dralucianamires</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-12 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Dra. Luciana Ramires - Todos os direitos reservados
          </p>
          <p className="text-gray-500 text-xs mt-2">
            CNPJ: 59.185.350/0001-12
          </p>
          <div className="mt-4">
            <Link
              to="/politica-de-privacidade"
              className="text-[#9f7b8f] hover:text-[#8a6a7d] text-sm transition-colors underline"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
