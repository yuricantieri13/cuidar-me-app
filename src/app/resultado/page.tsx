"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, Download, Share2, ArrowRight, CheckCircle2, AlertCircle, Sparkles, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QuizResult } from "@/lib/types";
import { calculateQuizResult, getLevelDescription } from "@/lib/quiz-engine";
import { getQuizInfo } from "@/lib/questions";

export default function ResultadoPage() {
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [hasPurchased, setHasPurchased] = useState(false);

  useEffect(() => {
    const purchased = localStorage.getItem('hasPurchased');
    if (!purchased) {
      router.push('/paywall');
      return;
    }

    setHasPurchased(true);

    const quizData = localStorage.getItem('quizAnswers');
    if (quizData) {
      const { quizType, answers } = JSON.parse(quizData);
      const calculatedResult = calculateQuizResult(quizType, answers);
      setResult(calculatedResult);
      
      // Salvar resultado
      const savedResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
      savedResults.push(calculatedResult);
      localStorage.setItem('quizResults', JSON.stringify(savedResults));
    } else {
      router.push('/quiz');
    }
  }, [router]);

  if (!result || !hasPurchased) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4">
            <svg viewBox="0 0 100 100" fill="none" className="animate-spin">
              <circle cx="50" cy="50" r="40" stroke="url(#loadGrad)" strokeWidth="4" strokeDasharray="60,200" strokeLinecap="round" />
              <defs>
                <linearGradient id="loadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9333ea" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <p className="text-gray-600 font-medium">Preparando seu relatório...</p>
        </div>
      </div>
    );
  }

  const quizInfo = getQuizInfo(result.quizType);
  const levelDescription = getLevelDescription(result.quizType, result.level);

  const getLevelColor = () => {
    if (result.quizType === "eq" || result.quizType === "wellbeing") {
      return result.level === "high" ? "green" : result.level === "medium" ? "yellow" : "red";
    } else {
      return result.level === "high" ? "red" : result.level === "medium" ? "yellow" : "green";
    }
  };

  const levelColor = getLevelColor();

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50 relative overflow-hidden">
      {/* Ilustração de fundo global */}
      <div className="fixed top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 1200 800" fill="none">
          <circle cx="200" cy="200" r="150" fill="#9333ea" />
          <circle cx="1000" cy="600" r="200" fill="#3b82f6" />
          <ellipse cx="600" cy="400" rx="300" ry="200" fill="#ec4899" opacity="0.5" />
          <path d="M100 700 Q300 600 500 700 T900 700" stroke="#8b5cf6" strokeWidth="3" fill="none" />
        </svg>
      </div>

      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Cuidar.me
              </span>
            </Link>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="shadow-sm hover:shadow-md transition-all">
                <Download className="w-4 h-4 mr-2" />
                Baixar PDF
              </Button>
              <Button variant="outline" size="sm" className="shadow-sm hover:shadow-md transition-all">
                <Share2 className="w-4 h-4 mr-2" />
                Compartilhar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12 relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Success Banner com Ilustração */}
          <Card className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-2xl relative overflow-hidden">
            {/* Ilustração decorativa */}
            <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
              <svg viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="80" fill="white" />
                <path d="M60 100 L90 130 L140 70" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-1">Seu Relatório Completo</h1>
                <p className="text-purple-100">
                  {quizInfo?.title} • Análise personalizada baseada em suas respostas
                </p>
              </div>
            </div>
          </Card>

          {/* Overall Score com Ilustração */}
          <Card className="p-8 shadow-xl border-2 border-purple-100 relative overflow-hidden">
            {/* Ilustração de fundo */}
            <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
              <svg viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="80" fill="url(#scoreGrad)" />
                <defs>
                  <radialGradient id="scoreGrad">
                    <stop offset="0%" stopColor="#9333ea" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </radialGradient>
                </defs>
              </svg>
            </div>

            <div className="text-center mb-6 relative z-10">
              <h2 className="text-3xl font-bold mb-2">Resultado Geral</h2>
              <p className="text-gray-600">{levelDescription}</p>
            </div>

            <div className="flex items-center justify-center mb-6 relative z-10">
              <div className="relative w-48 h-48">
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    className="text-gray-200"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 88}`}
                    strokeDashoffset={`${2 * Math.PI * 88 * (1 - result.score / 100)}`}
                    className={`text-${levelColor}-500`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl font-bold">{result.score}</div>
                    <div className="text-sm text-gray-500">de 100</div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-xl bg-${levelColor}-50 border-2 border-${levelColor}-200 relative z-10`}>
              <div className="flex items-start gap-3">
                <AlertCircle className={`w-5 h-5 text-${levelColor}-600 flex-shrink-0 mt-0.5`} />
                <div>
                  <p className={`font-medium text-${levelColor}-800 mb-1`}>
                    {result.level === "high" && (result.quizType === "trauma" || result.quizType === "tdah")
                      ? "Recomendamos buscar acompanhamento profissional"
                      : result.level === "high" && (result.quizType === "eq" || result.quizType === "wellbeing")
                      ? "Parabéns! Continue mantendo seus hábitos saudáveis"
                      : "Continue trabalhando em seu desenvolvimento pessoal"}
                  </p>
                  <p className={`text-sm text-${levelColor}-700`}>
                    Este é um resultado de autoavaliação, não um diagnóstico médico.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Categories Breakdown */}
          <Card className="p-8 shadow-xl border-2 border-purple-100">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              Análise por Categoria
            </h2>
            <div className="space-y-6">
              {Object.entries(result.categories).map(([category, score]) => (
                <div key={category}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-700 capitalize">
                      {category.replace(/_/g, " ")}
                    </span>
                    <span className="text-gray-600 font-semibold">{Math.round(score)}%</span>
                  </div>
                  <Progress value={score} className="h-3 shadow-sm" />
                </div>
              ))}
            </div>
          </Card>

          {/* Strengths com Ilustração */}
          <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
              <svg viewBox="0 0 200 200" fill="none">
                <path d="M100 40 L120 90 L170 100 L130 140 L140 190 L100 160 L60 190 L70 140 L30 100 L80 90 Z" fill="#10b981" />
              </svg>
            </div>

            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shadow-sm">
                <Sparkles className="w-5 h-5 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-green-800">Seus Pontos Fortes</h2>
            </div>
            <ul className="space-y-3 relative z-10">
              {result.strengths.map((strength, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Challenges com Ilustração */}
          <Card className="p-8 bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
              <svg viewBox="0 0 200 200" fill="none">
                <path d="M100 40 L140 100 L100 160 L60 100 Z" fill="#f97316" />
                <circle cx="100" cy="100" r="30" fill="#fb923c" />
              </svg>
            </div>

            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center shadow-sm">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <h2 className="text-2xl font-bold text-orange-800">Áreas de Desenvolvimento</h2>
            </div>
            <ul className="space-y-3 relative z-10">
              {result.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{challenge}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Recommendations com Ilustração */}
          <Card className="p-8 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
              <svg viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="60" fill="#9333ea" opacity="0.3" />
                <circle cx="100" cy="100" r="40" fill="#3b82f6" opacity="0.5" />
                <path d="M100 60 L100 100 L130 100" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>

            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center shadow-sm">
                <Heart className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-purple-800">Recomendações Personalizadas</h2>
            </div>
            <ul className="space-y-3 relative z-10">
              {result.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-white/50 rounded-lg">
                  <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5 shadow-sm">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{recommendation}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Next Steps com Ilustração */}
          <Card className="p-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
              <svg viewBox="0 0 200 200" fill="none">
                <path d="M50 100 L100 50 L150 100 L100 150 Z" fill="white" />
                <circle cx="100" cy="100" r="30" fill="white" opacity="0.5" />
                <path d="M80 100 L100 80 L120 100" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold mb-4 relative z-10">Próximos Passos</h2>
            <p className="mb-6 text-purple-100 relative z-10">
              Agora que você conhece melhor seus padrões, é hora de colocar em prática!
              Acesse seu dashboard para começar seu plano diário de 30 dias.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all relative z-10">
                Ir para o Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </Card>

          {/* Disclaimer */}
          <div className="text-center text-sm text-gray-500 p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200">
            <p className="font-medium mb-2">⚠️ Aviso Importante</p>
            <p>
              Este relatório é uma ferramenta de autoconhecimento e não substitui avaliação profissional.
              Se você está enfrentando dificuldades significativas, procure um psicólogo ou psiquiatra.
              Em caso de emergência, ligue para 188 (CVV - Centro de Valorização da Vida).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
