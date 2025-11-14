"use client";

import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function TermosPage() {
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
          <h1 className="text-4xl font-bold mb-8">Termos de Uso</h1>

          <Card className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-3">1. Aceitação dos Termos</h2>
              <p className="text-gray-700 leading-relaxed">
                Ao acessar e usar o Cuidar.me, você concorda com estes Termos de Uso. 
                Se você não concorda com qualquer parte destes termos, não deve usar nosso serviço.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">2. Natureza do Serviço</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                O Cuidar.me é uma ferramenta de autoconhecimento e bem-estar que oferece:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Quizzes de autoavaliação baseados em metodologias científicas adaptadas</li>
                <li>Relatórios personalizados sobre padrões emocionais e comportamentais</li>
                <li>Exercícios diários e recomendações para desenvolvimento pessoal</li>
              </ul>
            </div>

            <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
              <h2 className="text-2xl font-bold mb-3 text-red-800">3. Aviso Importante - Não é Diagnóstico Médico</h2>
              <p className="text-red-700 leading-relaxed mb-3">
                <strong>O Cuidar.me NÃO oferece diagnósticos médicos ou psicológicos.</strong> Nossos quizzes e 
                relatórios são ferramentas de autoconhecimento e reflexão pessoal, não substituindo:
              </p>
              <ul className="list-disc list-inside space-y-2 text-red-700 ml-4">
                <li>Avaliação profissional de psicólogo, psiquiatra ou médico</li>
                <li>Tratamento psicoterapêutico ou psiquiátrico</li>
                <li>Diagnóstico clínico de transtornos mentais</li>
                <li>Prescrição ou orientação sobre medicamentos</li>
              </ul>
              <p className="text-red-700 leading-relaxed mt-3">
                Se você está enfrentando dificuldades significativas, busque ajuda profissional qualificada.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">4. Uso Adequado do Serviço</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Você concorda em usar o Cuidar.me apenas para:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Autoconhecimento e desenvolvimento pessoal</li>
                <li>Reflexão sobre padrões emocionais e comportamentais</li>
                <li>Complemento (não substituição) de acompanhamento profissional</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">5. Compra e Pagamento</h2>
              <p className="text-gray-700 leading-relaxed mb-3">
                Ao adquirir o relatório completo:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>O pagamento é único, sem cobranças recorrentes</li>
                <li>Você tem acesso vitalício ao seu relatório</li>
                <li>Garantia de 7 dias para reembolso integral</li>
                <li>Preço entre R$19,90 e R$29,90 conforme promoções vigentes</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">6. Garantia de Reembolso</h2>
              <p className="text-gray-700 leading-relaxed">
                Oferecemos garantia incondicional de 7 dias. Se você não estiver satisfeito 
                com o relatório, basta solicitar reembolso através do email contato@cuidar.me 
                e devolveremos 100% do valor pago, sem perguntas.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">7. Propriedade Intelectual</h2>
              <p className="text-gray-700 leading-relaxed">
                Todo o conteúdo do Cuidar.me (textos, quizzes, algoritmos, design) é protegido 
                por direitos autorais. Você pode usar seu relatório pessoal, mas não pode 
                reproduzir, distribuir ou comercializar nosso conteúdo.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">8. Limitação de Responsabilidade</h2>
              <p className="text-gray-700 leading-relaxed">
                O Cuidar.me não se responsabiliza por decisões tomadas com base nos resultados 
                dos quizzes. Recomendamos sempre buscar orientação profissional para questões 
                de saúde mental.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">9. Modificações nos Termos</h2>
              <p className="text-gray-700 leading-relaxed">
                Podemos atualizar estes termos periodicamente. Mudanças significativas serão 
                comunicadas por email. O uso continuado do serviço após mudanças constitui 
                aceitação dos novos termos.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">10. Contato</h2>
              <p className="text-gray-700 leading-relaxed">
                Para dúvidas sobre estes termos, entre em contato:
              </p>
              <p className="text-gray-700 mt-2">
                Email: <a href="mailto:contato@cuidar.me" className="text-purple-600 hover:underline">contato@cuidar.me</a>
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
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
