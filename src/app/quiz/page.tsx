"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Heart, Brain, Sparkles, TrendingUp, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { QuizType, Question, QuizAnswer } from "@/lib/types";
import { getQuestionsByType, getQuizInfo } from "@/lib/questions";

export default function QuizPage() {
  const router = useRouter();
  const [selectedQuiz, setSelectedQuiz] = useState<QuizType | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<number | string | null>(null);

  const questions = selectedQuiz ? getQuestionsByType(selectedQuiz) : [];
  const quizInfo = selectedQuiz ? getQuizInfo(selectedQuiz) : null;
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  const handleQuizSelect = (quizType: QuizType) => {
    setSelectedQuiz(quizType);
    setCurrentQuestion(0);
    setAnswers([]);
    setCurrentAnswer(null);
  };

  const handleAnswer = (value: number | string) => {
    setCurrentAnswer(value);
  };

  const handleNext = () => {
    if (currentAnswer === null) return;

    const newAnswers = [
      ...answers,
      {
        questionId: questions[currentQuestion].id,
        value: currentAnswer
      }
    ];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentAnswer(null);
    } else {
      // Quiz completo - salvar respostas e redirecionar para paywall
      localStorage.setItem('quizAnswers', JSON.stringify({
        quizType: selectedQuiz,
        answers: newAnswers,
        timestamp: new Date().toISOString()
      }));
      router.push('/paywall');
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      const previousAnswer = answers[currentQuestion - 1];
      setCurrentAnswer(previousAnswer?.value || null);
      setAnswers(answers.slice(0, -1));
    }
  };

  const quizOptions = [
    {
      type: "trauma" as QuizType,
      icon: Heart,
      color: "purple",
      title: "Trauma de Infância",
      description: "Identifique padrões emocionais originados na infância",
      questions: 15,
      duration: "5 min"
    },
    {
      type: "tdah" as QuizType,
      icon: Brain,
      color: "blue",
      title: "TDAH Adulto",
      description: "Avalie sinais de desatenção, impulsividade e hiperatividade",
      questions: 18,
      duration: "6 min"
    },
    {
      type: "eq" as QuizType,
      icon: Sparkles,
      color: "green",
      title: "Inteligência Emocional",
      description: "Descubra seu nível de autoconsciência e empatia",
      questions: 20,
      duration: "7 min"
    },
    {
      type: "wellbeing" as QuizType,
      icon: TrendingUp,
      color: "orange",
      title: "Bem-estar Geral",
      description: "Avalie seu sono, estresse e hábitos diários",
      questions: 16,
      duration: "5 min"
    }
  ];

  if (!selectedQuiz) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50">
        {/* Header */}
        <header className="border-b bg-white/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Cuidar.me
              </span>
            </Link>
          </div>
        </header>

        {/* Quiz Selection com Ilustração */}
        <section className="container mx-auto px-4 py-16 relative overflow-hidden">
          {/* Ilustração de fundo */}
          <div className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none">
            <svg viewBox="0 0 400 400" fill="none">
              <circle cx="200" cy="200" r="150" fill="url(#grad1)" />
              <circle cx="250" cy="150" r="100" fill="url(#grad2)" opacity="0.6" />
              <defs>
                <radialGradient id="grad1">
                  <stop offset="0%" stopColor="#9333ea" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </radialGradient>
                <radialGradient id="grad2">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-12">
              {/* Ilustração decorativa acima do título */}
              <div className="w-24 h-24 mx-auto mb-6 opacity-80">
                <svg viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="40" stroke="url(#titleGrad)" strokeWidth="2" strokeDasharray="5,5" />
                  <circle cx="50" cy="50" r="25" fill="url(#titleGrad)" opacity="0.3" />
                  <path d="M50 30 L50 50 L65 50" stroke="url(#titleGrad)" strokeWidth="2" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="titleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9333ea" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Escolha seu Quiz
              </h1>
              <p className="text-xl text-gray-600">
                Selecione a área que você gostaria de explorar primeiro
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {quizOptions.map((quiz) => {
                const Icon = quiz.icon;
                return (
                  <Card
                    key={quiz.type}
                    className="p-6 cursor-pointer hover:shadow-xl transition-all border-2 hover:border-purple-300 relative overflow-hidden group"
                    onClick={() => handleQuizSelect(quiz.type)}
                  >
                    {/* Ilustração de fundo do card */}
                    <div className="absolute -bottom-6 -right-6 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity">
                      <svg viewBox="0 0 100 100" fill="none">
                        <circle cx="50" cy="50" r="40" fill={`url(#${quiz.type}Grad)`} />
                        <defs>
                          <radialGradient id={`${quiz.type}Grad`}>
                            <stop offset="0%" stopColor={quiz.color === "purple" ? "#9333ea" : quiz.color === "blue" ? "#3b82f6" : quiz.color === "green" ? "#10b981" : "#f97316"} />
                            <stop offset="100%" stopColor={quiz.color === "purple" ? "#ec4899" : quiz.color === "blue" ? "#8b5cf6" : quiz.color === "green" ? "#34d399" : "#fb923c"} />
                          </radialGradient>
                        </defs>
                      </svg>
                    </div>

                    <div className="flex items-start gap-4 relative z-10">
                      <div className={`w-12 h-12 bg-gradient-to-br from-${quiz.color}-100 to-${quiz.color}-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                        <Icon className={`w-6 h-6 text-${quiz.color}-600`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2">{quiz.title}</h3>
                        <p className="text-gray-600 text-sm mb-3">
                          {quiz.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <span className={`text-xs bg-${quiz.color}-50 text-${quiz.color}-700 px-3 py-1 rounded-full font-medium`}>
                            {quiz.questions} perguntas
                          </span>
                          <span className={`text-xs bg-${quiz.color}-50 text-${quiz.color}-700 px-3 py-1 rounded-full font-medium`}>
                            {quiz.duration}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Cuidar.me
              </span>
            </Link>
            <div className="text-sm text-gray-600 font-medium">
              {quizInfo?.title}
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Pergunta {currentQuestion + 1} de {questions.length}
              </span>
              <span className="text-sm text-gray-500">
                {Math.round(progress)}% completo
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Question com Ilustração */}
      <section className="container mx-auto px-4 py-12 relative overflow-hidden">
        {/* Ilustração de fundo suave */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-5 pointer-events-none">
          <svg viewBox="0 0 800 600" fill="none">
            <circle cx="400" cy="300" r="200" fill="url(#questionGrad)" />
            <ellipse cx="300" cy="400" rx="150" ry="100" fill="url(#questionGrad2)" opacity="0.5" />
            <defs>
              <radialGradient id="questionGrad">
                <stop offset="0%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#3b82f6" />
              </radialGradient>
              <radialGradient id="questionGrad2">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          <Card className="p-8 md:p-12 shadow-xl border-2 border-purple-100">
            {/* Ilustração decorativa no topo do card */}
            <div className="w-16 h-16 mx-auto mb-6 opacity-60">
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="28" stroke="url(#cardGrad)" strokeWidth="2" strokeDasharray="4,4" />
                <circle cx="32" cy="32" r="16" fill="url(#cardGrad)" opacity="0.2" />
                <defs>
                  <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9333ea" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800 text-center">
              {currentQ.text}
            </h2>

            {/* Scale Questions */}
            {currentQ.type === "scale" && (
              <div className="space-y-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2 px-2">
                  <span className="font-medium">{currentQ.scaleLabels?.min}</span>
                  <span className="font-medium">{currentQ.scaleLabels?.max}</span>
                </div>
                <div className="grid grid-cols-5 gap-3">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <button
                      key={value}
                      onClick={() => handleAnswer(value)}
                      className={`h-16 rounded-xl border-2 transition-all font-semibold text-lg shadow-sm hover:shadow-md ${
                        currentAnswer === value
                          ? "border-purple-600 bg-gradient-to-br from-purple-600 to-blue-600 text-white scale-105"
                          : "border-gray-200 hover:border-purple-300 bg-white hover:bg-purple-50"
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Multiple Choice Questions */}
            {currentQ.type === "multiple" && (
              <div className="space-y-3">
                {currentQ.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left shadow-sm hover:shadow-md ${
                      currentAnswer === option
                        ? "border-purple-600 bg-gradient-to-r from-purple-50 to-blue-50 shadow-md"
                        : "border-gray-200 hover:border-purple-300 bg-white hover:bg-purple-50"
                    }`}
                  >
                    <span className="font-medium">{option}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Yes/No Questions */}
            {currentQ.type === "yesno" && (
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleAnswer("yes")}
                  className={`p-6 rounded-xl border-2 transition-all font-semibold shadow-sm hover:shadow-md ${
                    currentAnswer === "yes"
                      ? "border-purple-600 bg-gradient-to-br from-purple-600 to-blue-600 text-white scale-105"
                      : "border-gray-200 hover:border-purple-300 bg-white hover:bg-purple-50"
                  }`}
                >
                  Sim
                </button>
                <button
                  onClick={() => handleAnswer("no")}
                  className={`p-6 rounded-xl border-2 transition-all font-semibold shadow-sm hover:shadow-md ${
                    currentAnswer === "no"
                      ? "border-purple-600 bg-gradient-to-br from-purple-600 to-blue-600 text-white scale-105"
                      : "border-gray-200 hover:border-purple-300 bg-white hover:bg-purple-50"
                  }`}
                >
                  Não
                </button>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {currentQuestion > 0 && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleBack}
                  className="flex-1 border-2 hover:bg-gray-50"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Voltar
                </Button>
              )}
              <Button
                size="lg"
                onClick={handleNext}
                disabled={currentAnswer === null}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
              >
                {currentQuestion === questions.length - 1 ? "Ver Resultado" : "Continuar"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </Card>

          {/* Help Text */}
          <div className="text-center mt-6 flex items-center justify-center gap-2">
            <div className="w-8 h-8 opacity-60">
              <svg viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" fill="url(#helpGrad)" opacity="0.3" />
                <path d="M16 10 L16 18 M16 22 L16 23" stroke="url(#helpGrad)" strokeWidth="2" strokeLinecap="round" />
                <defs>
                  <linearGradient id="helpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9333ea" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <p className="text-sm text-gray-500">
              Responda com honestidade para resultados mais precisos
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
