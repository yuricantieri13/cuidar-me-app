"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Brain, Sparkles, TrendingUp, ArrowRight, CheckCircle2, Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-purple-600" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Cuidar.me
            </span>
          </div>
          <Link href="/dashboard">
            <Button variant="ghost">Entrar</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section com Ilustração */}
      <section className="container mx-auto px-4 py-16 md:py-24 relative overflow-hidden">
        {/* Ilustração de fundo - formas orgânicas abstratas */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-20 pointer-events-none">
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="150" r="120" fill="url(#gradient1)" />
            <ellipse cx="280" cy="250" rx="100" ry="80" fill="url(#gradient2)" opacity="0.6" />
            <path d="M100 300 Q150 250 200 300 T300 300" stroke="url(#gradient3)" strokeWidth="3" fill="none" opacity="0.4" />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Autoconhecimento baseado em ciência
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Descubra mais sobre{" "}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              você mesmo
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Quizzes personalizados que revelam padrões emocionais, traumas de infância, 
            sinais de TDAH e seu nível de inteligência emocional. Receba um plano diário 
            de autocuidado feito para você.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/quiz">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
                Começar Quiz Gratuito
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <p className="text-sm text-gray-500">
            ✨ Sem cadastro necessário • 5 minutos • Resultado imediato
          </p>
        </div>

        {/* Ilustração inferior esquerda */}
        <div className="absolute bottom-0 left-0 w-64 h-64 opacity-15 pointer-events-none">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="150" r="40" fill="#a855f7" opacity="0.3" />
            <circle cx="120" cy="120" r="60" fill="#3b82f6" opacity="0.2" />
            <path d="M20 180 Q60 140 100 180" stroke="#ec4899" strokeWidth="2" fill="none" opacity="0.4" />
          </svg>
        </div>
      </section>

      {/* Como Funciona com Ilustrações */}
      <section className="container mx-auto px-4 py-16 bg-white/50 rounded-3xl my-8 relative overflow-hidden">
        {/* Ilustração decorativa */}
        <div className="absolute top-10 right-10 w-32 h-32 opacity-10">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="40" stroke="#9333ea" strokeWidth="2" strokeDasharray="5,5" />
            <circle cx="50" cy="50" r="20" fill="#3b82f6" opacity="0.3" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Como funciona em 3 passos
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center space-y-4 border-2 hover:border-purple-200 transition-all hover:shadow-lg relative overflow-hidden group">
              {/* Ilustração de fundo do card */}
              <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="none">
                  <path d="M20 50 Q50 20 80 50 T140 50" stroke="#9333ea" strokeWidth="3" fill="none" />
                </svg>
              </div>
              
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto shadow-md">
                <Brain className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold">1. Faça o Quiz</h3>
              <p className="text-gray-600">
                Responda perguntas simples e diretas sobre suas emoções, 
                comportamentos e experiências de vida.
              </p>
            </Card>

            <Card className="p-6 text-center space-y-4 border-2 hover:border-blue-200 transition-all hover:shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="30" fill="#3b82f6" opacity="0.3" />
                  <circle cx="50" cy="50" r="20" fill="#3b82f6" opacity="0.5" />
                </svg>
              </div>
              
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto shadow-md">
                <Sparkles className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold">2. Veja seu Resultado</h3>
              <p className="text-gray-600">
                Receba uma análise personalizada com gráficos, pontos fortes 
                e áreas de desenvolvimento.
              </p>
            </Card>

            <Card className="p-6 text-center space-y-4 border-2 hover:border-green-200 transition-all hover:shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="none">
                  <path d="M30 70 L50 30 L70 70" stroke="#10b981" strokeWidth="3" fill="none" />
                </svg>
              </div>
              
              <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto shadow-md">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold">3. Receba Plano Diário</h3>
              <p className="text-gray-600">
                Exercícios práticos, reflexões e estratégias personalizadas 
                para seu crescimento emocional.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Quizzes Disponíveis com Ilustrações */}
      <section className="container mx-auto px-4 py-16 relative">
        {/* Ilustração de fundo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
          <svg viewBox="0 0 800 600" fill="none">
            <circle cx="200" cy="200" r="150" fill="#9333ea" />
            <circle cx="600" cy="400" r="120" fill="#3b82f6" />
            <ellipse cx="400" cy="300" rx="200" ry="100" fill="#ec4899" opacity="0.5" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Escolha seu Quiz
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Cada quiz foi desenvolvido com base em metodologias científicas 
            adaptadas para autoavaliação
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4 hover:shadow-xl transition-all cursor-pointer border-2 hover:border-purple-300 relative overflow-hidden group">
              {/* Ilustração decorativa no card */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="40" fill="#9333ea" />
                  <path d="M30 50 Q50 30 70 50" stroke="#ec4899" strokeWidth="2" fill="none" />
                </svg>
              </div>
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Heart className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Trauma de Infância</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Identifique padrões emocionais originados na infância e 
                    entenda como eles afetam sua vida adulta.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full font-medium">15 perguntas</span>
                    <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1 rounded-full font-medium">5 min</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4 hover:shadow-xl transition-all cursor-pointer border-2 hover:border-blue-300 relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="none">
                  <rect x="20" y="20" width="60" height="60" rx="10" fill="#3b82f6" opacity="0.3" />
                  <circle cx="50" cy="50" r="20" fill="#3b82f6" />
                </svg>
              </div>
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Brain className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">TDAH Adulto</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Avalie sinais de desatenção, impulsividade e hiperatividade 
                    com base em critérios adaptados do ASRS.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">18 perguntas</span>
                    <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">6 min</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4 hover:shadow-xl transition-all cursor-pointer border-2 hover:border-green-300 relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="none">
                  <path d="M50 20 L80 80 L20 80 Z" fill="#10b981" opacity="0.3" />
                  <circle cx="50" cy="50" r="15" fill="#10b981" />
                </svg>
              </div>
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Inteligência Emocional</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Descubra seu nível de autoconsciência, autocontrole, 
                    empatia e habilidades sociais.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">20 perguntas</span>
                    <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">7 min</span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4 hover:shadow-xl transition-all cursor-pointer border-2 hover:border-orange-300 relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity">
                <svg viewBox="0 0 100 100" fill="none">
                  <ellipse cx="50" cy="50" rx="40" ry="30" fill="#f97316" opacity="0.3" />
                  <path d="M30 50 Q50 30 70 50 Q50 70 30 50" fill="#f97316" opacity="0.5" />
                </svg>
              </div>
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                  <TrendingUp className="w-6 h-6 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Bem-estar Geral</h3>
                  <p className="text-gray-600 text-sm mb-3">
                    Avalie seu sono, níveis de estresse, energia e hábitos 
                    diários para um panorama completo.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-orange-50 text-orange-700 px-3 py-1 rounded-full font-medium">16 perguntas</span>
                    <span className="text-xs bg-orange-50 text-orange-700 px-3 py-1 rounded-full font-medium">5 min</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/quiz">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all">
                Começar Agora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="container mx-auto px-4 py-16 bg-gradient-to-r from-purple-50 to-blue-50 rounded-3xl my-8 relative overflow-hidden">
        {/* Ilustração de fundo */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <svg viewBox="0 0 800 400" fill="none">
            <circle cx="100" cy="100" r="80" fill="#9333ea" />
            <circle cx="700" cy="300" r="100" fill="#3b82f6" />
            <path d="M200 200 Q400 100 600 200" stroke="#ec4899" strokeWidth="3" fill="none" />
          </svg>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            O que as pessoas estão dizendo
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-4 hover:shadow-lg transition-all bg-white/80 backdrop-blur-sm">
              <div className="flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-700">
                "Finalmente entendi padrões que me acompanham desde a infância. 
                O relatório foi muito esclarecedor e acolhedor."
              </p>
              <p className="text-sm text-gray-500 font-medium">— Ana, 32 anos</p>
            </Card>

            <Card className="p-6 space-y-4 hover:shadow-lg transition-all bg-white/80 backdrop-blur-sm">
              <div className="flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-700">
                "Os exercícios diários são práticos e realmente fazem diferença. 
                Sinto que estou evoluindo a cada dia."
              </p>
              <p className="text-sm text-gray-500 font-medium">— Carlos, 28 anos</p>
            </Card>

            <Card className="p-6 space-y-4 hover:shadow-lg transition-all bg-white/80 backdrop-blur-sm">
              <div className="flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-gray-700">
                "Descobri sinais de TDAH que nunca havia percebido. 
                Agora estou buscando ajuda profissional."
              </p>
              <p className="text-sm text-gray-500 font-medium">— Marina, 35 anos</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Por que escolher o Cuidar.me?
          </h2>
          
          <div className="space-y-4">
            {[
              "Baseado em metodologias científicas adaptadas",
              "Linguagem acolhedora e não-julgadora",
              "Resultados personalizados com gráficos visuais",
              "Plano diário de autocuidado sob medida",
              "Privacidade e segurança dos seus dados (LGPD)",
              "Acesso vitalício ao seu relatório",
              "Exercícios práticos para aplicar no dia a dia",
              "Suporte para identificar quando buscar ajuda profissional"
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-purple-50 transition-colors">
                <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto p-8 md:p-12 bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0 shadow-2xl relative overflow-hidden">
          {/* Ilustração decorativa */}
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
            <svg viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="80" fill="white" />
              <circle cx="100" cy="100" r="50" fill="white" opacity="0.5" />
              <path d="M50 100 Q100 50 150 100 T250 100" stroke="white" strokeWidth="3" fill="none" />
            </svg>
          </div>

          <div className="text-center space-y-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold">
              Pronto para se conhecer melhor?
            </h2>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Comece agora seu quiz gratuito e descubra insights valiosos 
              sobre sua saúde emocional e bem-estar.
            </p>
            <Link href="/quiz">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
                Começar Quiz Gratuito
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <p className="text-sm text-purple-100">
              Sem cadastro • Sem cartão de crédito • Resultado em 5 minutos
            </p>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-purple-600" />
              <span className="font-bold text-gray-800">Cuidar.me</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-600">
              <Link href="/termos" className="hover:text-purple-600 transition-colors">Termos de Uso</Link>
              <Link href="/privacidade" className="hover:text-purple-600 transition-colors">Privacidade</Link>
              <Link href="/contato" className="hover:text-purple-600 transition-colors">Contato</Link>
            </div>
          </div>
          <div className="text-center mt-6 text-sm text-gray-500">
            <p>⚠️ Este não é um diagnóstico médico. Para avaliação profissional, consulte um psicólogo ou psiquiatra.</p>
            <p className="mt-2">© 2024 Cuidar.me - Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
