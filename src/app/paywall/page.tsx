"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, CheckCircle2, X, Sparkles, Lock, Unlock, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PaywallPage() {
  const router = useRouter();
  const [quizData, setQuizData] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem('quizAnswers');
    if (data) {
      setQuizData(JSON.parse(data));
    } else {
      router.push('/quiz');
    }
  }, [router]);

  const handlePurchase = () => {
    // Simular compra - em produção, integrar com gateway de pagamento
    localStorage.setItem('hasPurchased', 'true');
    router.push('/resultado');
  };

  if (!quizData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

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

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Success Message */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Seu relatório está pronto! 🎉
            </h1>
            <p className="text-xl text-gray-600">
              Desbloqueie agora sua análise completa e personalizada
            </p>
          </div>

          {/* Comparison Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Free Version */}
            <Card className="p-6 relative">
              <div className="absolute top-4 right-4">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-500">Versão Gratuita</h3>
              <div className="space-y-3">
                {[
                  { text: "Resultado básico", available: true },
                  { text: "Pontuação geral", available: true },
                  { text: "Análise detalhada", available: false },
                  { text: "Gráficos personalizados", available: false },
                  { text: "Plano diário de 30 dias", available: false },
                  { text: "Exercícios práticos", available: false },
                  { text: "Recomendações personalizadas", available: false },
                  { text: "Acesso vitalício", available: false }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {item.available ? (
                      <CheckCircle2 className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    )}
                    <span className={item.available ? "text-gray-600" : "text-gray-400 line-through"}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Premium Version */}
            <Card className="p-6 border-2 border-purple-600 relative bg-gradient-to-br from-purple-50 to-blue-50">
              <div className="absolute -top-3 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                Recomendado
              </div>
              <div className="absolute top-4 right-4">
                <Unlock className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-purple-600">Versão Completa</h3>
              <div className="space-y-3">
                {[
                  "Resultado básico",
                  "Pontuação geral",
                  "Análise detalhada e profunda",
                  "Gráficos personalizados",
                  "Plano diário de 30 dias",
                  "Exercícios práticos diários",
                  "Recomendações personalizadas",
                  "Acesso vitalício ao relatório"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-white rounded-lg">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-purple-600">R$ 24,90</span>
                  <span className="text-gray-500 line-through">R$ 49,90</span>
                </div>
                <p className="text-sm text-gray-600">
                  Pagamento único • Sem mensalidades • Acesso vitalício
                </p>
              </div>

              <Button
                size="lg"
                onClick={handlePurchase}
                className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-lg py-6"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Desbloquear Relatório Completo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Card>
          </div>

          {/* Benefits */}
          <Card className="p-8 bg-white">
            <h3 className="text-2xl font-bold mb-6 text-center">
              O que você vai receber:
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Análise Profunda",
                  description: "Entenda seus padrões emocionais com explicações detalhadas e acolhedoras"
                },
                {
                  title: "Gráficos Visuais",
                  description: "Visualize seus resultados em gráficos claros e fáceis de entender"
                },
                {
                  title: "Plano de 30 Dias",
                  description: "Exercícios diários personalizados para seu crescimento emocional"
                },
                {
                  title: "Recomendações Práticas",
                  description: "Estratégias aplicáveis no dia a dia para melhorar seu bem-estar"
                },
                {
                  title: "Pontos Fortes",
                  description: "Descubra suas qualidades e como potencializá-las"
                },
                {
                  title: "Áreas de Desenvolvimento",
                  description: "Identifique desafios e receba orientações para superá-los"
                }
              ].map((benefit, index) => (
                <div key={index} className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-800 mb-1">{benefit.title}</h4>
                    <p className="text-sm text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Guarantee */}
          <div className="mt-8 text-center">
            <Card className="inline-block p-6 bg-green-50 border-green-200">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
                <div className="text-left">
                  <p className="font-bold text-gray-800">Garantia de 7 dias</p>
                  <p className="text-sm text-gray-600">
                    Não gostou? Devolvemos 100% do seu dinheiro, sem perguntas
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Security Notice */}
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>🔒 Pagamento seguro • 🇧🇷 Dados protegidos pela LGPD</p>
            <p className="mt-2">⚠️ Este não é um diagnóstico médico. Para avaliação profissional, consulte um psicólogo.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
