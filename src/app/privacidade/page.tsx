"use client";

import { Card } from "@/components/ui/card";
import { Heart, Shield, Lock, Eye, Database, UserCheck } from "lucide-react";
import Link from "next/link";

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Cuidar.me
            </span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Política de Privacidade</h1>

          <Card className="p-8 space-y-6">
            <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-purple-800 mb-2">Seu compromisso com sua privacidade</h3>
                  <p className="text-purple-700 text-sm">
                    No Cuidar.me, levamos sua privacidade muito a sério. Esta política explica 
                    como coletamos, usamos e protegemos seus dados pessoais, em conformidade 
                    com a Lei Geral de Proteção de Dados (LGPD - Lei 13.709/2018).
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <Database className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold">1. Dados que Coletamos</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                Coletamos apenas os dados necessários para fornecer nosso serviço:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Dados de cadastro:</strong> Email (opcional, apenas se você criar conta)</li>
                <li><strong>Respostas dos quizzes:</strong> Suas respostas são armazenadas para gerar seu relatório</li>
                <li><strong>Dados de pagamento:</strong> Processados por gateway seguro (não armazenamos dados de cartão)</li>
                <li><strong>Dados de uso:</strong> Informações sobre como você usa o app (páginas visitadas, tempo de uso)</li>
                <li><strong>Dados técnicos:</strong> IP, navegador, dispositivo (para segurança e melhorias)</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <Eye className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold">2. Como Usamos Seus Dados</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                Usamos seus dados exclusivamente para:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Gerar seu relatório personalizado baseado nas respostas do quiz</li>
                <li>Fornecer exercícios diários e recomendações personalizadas</li>
                <li>Processar pagamentos e enviar recibos</li>
                <li>Enviar seu relatório e comunicações relacionadas ao serviço</li>
                <li>Melhorar nosso serviço através de análises agregadas e anônimas</li>
                <li>Garantir segurança e prevenir fraudes</li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
              <div className="flex items-start gap-3">
                <Lock className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-green-800 mb-2">O que NÃO fazemos com seus dados</h3>
                  <ul className="list-disc list-inside space-y-1 text-green-700 text-sm ml-4">
                    <li>Não vendemos seus dados para terceiros</li>
                    <li>Não compartilhamos suas respostas com ninguém</li>
                    <li>Não usamos seus dados para publicidade de terceiros</li>
                    <li>Não enviamos spam ou emails não solicitados</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold">3. Como Protegemos Seus Dados</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                Implementamos medidas de segurança rigorosas:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Criptografia:</strong> Todos os dados são criptografados em trânsito (HTTPS) e em repouso</li>
                <li><strong>Servidores seguros:</strong> Hospedagem em infraestrutura de nível empresarial</li>
                <li><strong>Acesso restrito:</strong> Apenas equipe autorizada tem acesso aos dados</li>
                <li><strong>Backups regulares:</strong> Para garantir que seus dados não sejam perdidos</li>
                <li><strong>Monitoramento:</strong> Sistemas de detecção de ameaças e tentativas de acesso não autorizado</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-3">
                <UserCheck className="w-6 h-6 text-purple-600" />
                <h2 className="text-2xl font-bold">4. Seus Direitos (LGPD)</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-3">
                De acordo com a LGPD, você tem direito a:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Acesso:</strong> Solicitar cópia de todos os seus dados</li>
                <li><strong>Correção:</strong> Corrigir dados incompletos ou incorretos</li>
                <li><strong>Exclusão:</strong> Solicitar exclusão de seus dados (direito ao esquecimento)</li>
                <li><strong>Portabilidade:</strong> Receber seus dados em formato estruturado</li>
                <li><strong>Revogação:</strong> Retirar consentimento a qualquer momento</li>
                <li><strong>Informação:</strong> Saber com quem compartilhamos seus dados</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                Para exercer qualquer desses direitos, envie email para: 
                <a href="mailto:privacidade@cuidar.me" className="text-purple-600 hover:underline ml-1">
                  privacidade@cuidar.me
                </a>
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">5. Compartilhamento de Dados</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Compartilhamos dados apenas quando estritamente necessário:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Gateway de pagamento:</strong> Para processar transações (dados de pagamento apenas)</li>
                <li><strong>Serviço de email:</strong> Para enviar relatórios e comunicações</li>
                <li><strong>Hospedagem:</strong> Servidores seguros que armazenam os dados</li>
                <li><strong>Obrigação legal:</strong> Se exigido por lei ou ordem judicial</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                Todos os parceiros são cuidadosamente selecionados e obrigados contratualmente 
                a proteger seus dados.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">6. Cookies e Tecnologias Similares</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Usamos cookies para:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Manter você logado no sistema</li>
                <li>Lembrar suas preferências</li>
                <li>Analisar como você usa o site (Google Analytics)</li>
                <li>Melhorar a experiência do usuário</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-3">
                Você pode desabilitar cookies nas configurações do navegador, mas isso pode 
                afetar a funcionalidade do site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">7. Retenção de Dados</h2>
              <p className="text-gray-700 leading-relaxed">
                Mantemos seus dados enquanto você usar o serviço ou conforme exigido por lei. 
                Após solicitação de exclusão, seus dados são removidos em até 30 dias, exceto 
                informações que devemos manter por obrigação legal (como dados fiscais por 5 anos).
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">8. Menores de Idade</h2>
              <p className="text-gray-700 leading-relaxed">
                O Cuidar.me é destinado a maiores de 18 anos. Não coletamos intencionalmente 
                dados de menores. Se você é responsável por um menor e acredita que ele forneceu 
                dados, entre em contato conosco imediatamente.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">9. Transferência Internacional</h2>
              <p className="text-gray-700 leading-relaxed">
                Seus dados são armazenados em servidores no Brasil. Se houver necessidade de 
                transferência internacional, garantiremos proteção adequada conforme LGPD.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">10. Alterações nesta Política</h2>
              <p className="text-gray-700 leading-relaxed">
                Podemos atualizar esta política periodicamente. Mudanças significativas serão 
                comunicadas por email. Recomendamos revisar esta página regularmente.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">11. Contato e Encarregado de Dados</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Para questões sobre privacidade e proteção de dados:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong> <a href="mailto:privacidade@cuidar.me" className="text-purple-600 hover:underline">privacidade@cuidar.me</a>
                </p>
                <p className="text-gray-700 mt-2">
                  <strong>Encarregado de Dados (DPO):</strong> Disponível através do email acima
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                <strong>Versão:</strong> 1.0
              </p>
            </div>
          </Card>

          <div className="mt-8 text-center">
            <Link href="/" className="text-purple-600 hover:underline">
              Voltar para a página inicial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
