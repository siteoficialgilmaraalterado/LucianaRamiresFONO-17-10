import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff8e9] to-[#f8edea]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#9f7b8f] hover:text-[#8a6a7d] transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span>Voltar para o site</span>
        </Link>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold text-[#9f7b8f] mb-8">
            Política de Privacidade
          </h1>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                1. Informações Gerais
              </h2>
              <p>
                Esta Política de Privacidade descreve como Dra. Luciana Ramires - Fonoaudiologia
                (CNPJ: 59.185.350/0001-12) coleta, usa, armazena e protege as informações pessoais
                dos usuários de nosso site.
              </p>
              <p className="mt-3">
                Ao utilizar nosso site, você concorda com as práticas descritas nesta política.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                2. Informações que Coletamos
              </h2>
              <p className="mb-3">Podemos coletar as seguintes informações:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Nome completo</li>
                <li>Endereço de e-mail</li>
                <li>Número de telefone</li>
                <li>Informações de navegação (endereço IP, tipo de navegador, páginas visitadas)</li>
                <li>Dados de interação com o site através de cookies e tecnologias similares</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                3. Como Usamos suas Informações
              </h2>
              <p className="mb-3">Utilizamos as informações coletadas para:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Responder a consultas e agendamentos</li>
                <li>Fornecer informações sobre nossos serviços</li>
                <li>Melhorar a experiência do usuário em nosso site</li>
                <li>Enviar comunicações relevantes sobre nossos serviços (quando autorizado)</li>
                <li>Cumprir obrigações legais e regulatórias</li>
                <li>Realizar análises estatísticas e melhorias no site</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                4. Cookies e Tecnologias de Rastreamento
              </h2>
              <p className="mb-3">
                Utilizamos cookies e tecnologias similares para melhorar a experiência do usuário e
                analisar o tráfego do site. Isso inclui:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Google Analytics:</strong> Para análise de tráfego e comportamento dos usuários
                </li>
                <li>
                  <strong>Google Ads:</strong> Para medir a eficácia de campanhas publicitárias
                </li>
                <li>
                  <strong>Cookies essenciais:</strong> Para funcionamento básico do site
                </li>
              </ul>
              <p className="mt-3">
                Você pode configurar seu navegador para recusar cookies, mas isso pode afetar
                algumas funcionalidades do site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                5. Compartilhamento de Informações
              </h2>
              <p className="mb-3">
                Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros,
                exceto nas seguintes situações:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Quando necessário para prestação de serviços (ex: plataformas de agendamento)</li>
                <li>Para cumprimento de obrigações legais</li>
                <li>Com seu consentimento explícito</li>
                <li>Com prestadores de serviços que auxiliam na operação do site (ex: Google Analytics)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                6. Segurança das Informações
              </h2>
              <p>
                Implementamos medidas de segurança técnicas e organizacionais para proteger suas
                informações contra acesso não autorizado, alteração, divulgação ou destruição.
                Isso inclui criptografia de dados, controles de acesso e práticas de segurança atualizadas.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                7. Seus Direitos (LGPD)
              </h2>
              <p className="mb-3">
                De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem os seguintes direitos:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Confirmação da existência de tratamento de dados</li>
                <li>Acesso aos seus dados pessoais</li>
                <li>Correção de dados incompletos, inexatos ou desatualizados</li>
                <li>Anonimização, bloqueio ou eliminação de dados desnecessários</li>
                <li>Portabilidade dos dados a outro fornecedor</li>
                <li>Eliminação dos dados tratados com seu consentimento</li>
                <li>Informação sobre compartilhamento de dados</li>
                <li>Revogação do consentimento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                8. Retenção de Dados
              </h2>
              <p>
                Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir as
                finalidades descritas nesta política, incluindo requisitos legais, contábeis ou
                de relatório aplicáveis.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                9. Links para Sites de Terceiros
              </h2>
              <p>
                Nosso site pode conter links para sites de terceiros. Não nos responsabilizamos
                pelas práticas de privacidade desses sites e recomendamos que você leia suas
                respectivas políticas de privacidade.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                10. Alterações nesta Política
              </h2>
              <p>
                Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre
                alterações significativas através de avisos em nosso site ou por e-mail.
                A data da última atualização será sempre indicada no início desta política.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-[#9f7b8f] mb-4">
                11. Contato
              </h2>
              <p className="mb-3">
                Para exercer seus direitos ou esclarecer dúvidas sobre esta Política de Privacidade,
                entre em contato conosco:
              </p>
              <div className="bg-[#fff8e9] p-4 rounded-lg">
                <p><strong>Dra. Luciana Ramires - Fonoaudiologia</strong></p>
                <p>CNPJ: 59.185.350/0001-12</p>
                <p>CRFa: 5-2093-6</p>
                <p className="mt-2">
                  <strong>E-mail:</strong> fga_luciana@hotmail.com
                </p>
                <p>
                  <strong>Telefone:</strong> (67) 98412-3612
                </p>
                <p>
                  <strong>Endereço:</strong> Rua Paraíba, 967, Jardim dos Estados,
                  Campo Grande - MS, CEP 79020-050
                </p>
              </div>
            </section>

            <section className="border-t border-gray-300 pt-6 mt-8">
              <p className="text-sm text-gray-600">
                <strong>Data da última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
