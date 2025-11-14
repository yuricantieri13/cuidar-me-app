"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Heart, 
  Brain, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  Calendar,
  Award,
  Target,
  Clock,
  ArrowRight,
  BarChart3
} from "lucide-react";
import Link from "next/link";
import { QuizResult, DailyExercise } from "@/lib/types";
import { getExercisesByType, getRandomQuote } from "@/lib/exercises";
import { getQuizInfo } from "@/lib/questions";

export default function DashboardPage() {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [todayExercises, setTodayExercises] = useState<DailyExercise[]>([]);
  const [streak, setStreak] = useState(0);
  const [completedToday, setCompletedToday] = useState(0);

  useEffect(() => {
    // Carregar resultados salvos
    const savedResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
    setResults(savedResults);

    // Carregar exercícios do dia
    if (savedResults.length > 0) {
      const latestResult = savedResults[savedResults.length - 1];
      const exercises = getExercisesByType(latestResult.quizType);
      // Pegar 3 exercícios aleatórios para hoje
      const shuffled = [...exercises].sort(() => 0.5 - Math.random());
      setTodayExercises(shuffled.slice(0, 3));
    }

    // Carregar progresso
    const progress = JSON.parse(localStorage.getItem('dailyProgress') || '{}');
    const today = new Date().toISOString().split('T')[0];
    setCompletedToday(progress[today]?.completed || 0);
    setStreak(calculateStreak(progress));
  }, []);

  const calculateStreak = (progress: any) => {
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      if (progress[dateStr]?.completed > 0) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    
    return streak;
  };

  const handleCompleteExercise = (exerciseId: string) => {
    const updatedExercises = todayExercises.map(ex =>
      ex.id === exerciseId ? { ...ex, completed: true } : ex
    );
    setTodayExercises(updatedExercises);

    // Salvar progresso
    const progress = JSON.parse(localStorage.getItem('dailyProgress') || '{}');
    const today = new Date().toISOString().split('T')[0];
    
    if (!progress[today]) {
      progress[today] = { completed: 0, exercises: [] };
    }
    
    progress[today].completed += 1;
    progress[today].exercises.push(exerciseId);
    
    localStorage.setItem('dailyProgress', JSON.stringify(progress));
    setCompletedToday(progress[today].completed);
    setStreak(calculateStreak(progress));
  };

  const latestResult = results.length > 0 ? results[results.length - 1] : null;
  const quote = latestResult ? getRandomQuote(latestResult.quizType) : "";

  const quizIcons = {
    trauma: Heart,
    tdah: Brain,
    eq: Sparkles,
    wellbeing: TrendingUp
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50">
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
            <Link href="/quiz">
              <Button variant="outline">Fazer Outro Quiz</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome Banner */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Bem-vindo ao seu Dashboard
            </h1>
            <p className="text-xl text-gray-600">
              Continue sua jornada de autoconhecimento e crescimento
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Quizzes Completos</p>
                  <p className="text-2xl font-bold">{results.length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Hoje</p>
                  <p className="text-2xl font-bold">{completedToday}/3</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Sequência</p>
                  <p className="text-2xl font-bold">{streak} dias</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Progresso</p>
                  <p className="text-2xl font-bold">{Math.round((completedToday / 3) * 100)}%</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Quote of the Day */}
          {quote && (
            <Card className="p-6 mb-8 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
              <div className="flex items-start gap-4">
                <Sparkles className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-medium text-purple-600 mb-1">Reflexão do Dia</p>
                  <p className="text-lg text-gray-800 italic">"{quote}"</p>
                </div>
              </div>
            </Card>
          )}

          {/* Main Tabs */}
          <Tabs defaultValue="exercises" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="exercises">Exercícios Diários</TabsTrigger>
              <TabsTrigger value="results">Meus Resultados</TabsTrigger>
              <TabsTrigger value="progress">Progresso</TabsTrigger>
            </TabsList>

            {/* Exercises Tab */}
            <TabsContent value="exercises" className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Exercícios de Hoje</h2>
                    <p className="text-gray-600">Complete 3 exercícios para manter sua sequência</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-purple-600">{completedToday}/3</div>
                    <div className="text-sm text-gray-500">completos</div>
                  </div>
                </div>

                <Progress value={(completedToday / 3) * 100} className="h-2 mb-6" />

                <div className="space-y-4">
                  {todayExercises.map((exercise) => (
                    <Card 
                      key={exercise.id} 
                      className={`p-6 ${exercise.completed ? 'bg-green-50 border-green-200' : 'hover:shadow-md transition-all'}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                          exercise.completed ? 'bg-green-100' : 'bg-purple-100'
                        }`}>
                          {exercise.completed ? (
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          ) : (
                            <Clock className="w-6 h-6 text-purple-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-lg font-bold">{exercise.title}</h3>
                            <span className="text-sm text-gray-500">{exercise.duration}</span>
                          </div>
                          <p className="text-gray-600 mb-4">{exercise.description}</p>
                          {!exercise.completed && (
                            <Button 
                              onClick={() => handleCompleteExercise(exercise.id)}
                              className="bg-purple-600 hover:bg-purple-700"
                            >
                              Marcar como Completo
                              <CheckCircle2 className="w-4 h-4 ml-2" />
                            </Button>
                          )}
                          {exercise.completed && (
                            <div className="flex items-center gap-2 text-green-600 font-medium">
                              <CheckCircle2 className="w-5 h-5" />
                              Exercício Completo!
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {completedToday === 3 && (
                  <Card className="p-6 mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                    <div className="flex items-center gap-4">
                      <Award className="w-12 h-12 text-green-600" />
                      <div>
                        <h3 className="text-xl font-bold text-green-800 mb-1">
                          Parabéns! 🎉
                        </h3>
                        <p className="text-green-700">
                          Você completou todos os exercícios de hoje! Continue assim e mantenha sua sequência de {streak} dias.
                        </p>
                      </div>
                    </div>
                  </Card>
                )}
              </Card>
            </TabsContent>

            {/* Results Tab */}
            <TabsContent value="results" className="space-y-4">
              {results.length === 0 ? (
                <Card className="p-12 text-center">
                  <Brain className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Nenhum resultado ainda</h3>
                  <p className="text-gray-600 mb-6">
                    Faça seu primeiro quiz para começar sua jornada de autoconhecimento
                  </p>
                  <Link href="/quiz">
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600">
                      Começar Quiz
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {results.map((result, index) => {
                    const quizInfo = getQuizInfo(result.quizType);
                    const Icon = quizIcons[result.quizType];
                    
                    return (
                      <Card key={index} className="p-6 hover:shadow-lg transition-all">
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-12 h-12 bg-${quizInfo?.color}-100 rounded-lg flex items-center justify-center`}>
                            <Icon className={`w-6 h-6 text-${quizInfo?.color}-600`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-1">{quizInfo?.title}</h3>
                            <p className="text-sm text-gray-500">
                              {new Date(result.timestamp).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex justify-between mb-2">
                            <span className="text-sm text-gray-600">Pontuação</span>
                            <span className="font-bold">{result.score}/100</span>
                          </div>
                          <Progress value={result.score} className="h-2" />
                        </div>

                        <div className="flex items-center justify-between">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            result.level === 'high' ? 'bg-red-100 text-red-700' :
                            result.level === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {result.level === 'high' ? 'Alto' : result.level === 'medium' ? 'Médio' : 'Baixo'}
                          </span>
                          <Link href="/resultado">
                            <Button variant="ghost" size="sm">
                              Ver Detalhes
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </Link>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </TabsContent>

            {/* Progress Tab */}
            <TabsContent value="progress" className="space-y-4">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                  <h2 className="text-2xl font-bold">Seu Progresso</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-6 bg-purple-50 rounded-lg">
                    <Award className="w-12 h-12 text-purple-600 mx-auto mb-2" />
                    <div className="text-3xl font-bold text-purple-600 mb-1">{streak}</div>
                    <div className="text-sm text-gray-600">Dias de Sequência</div>
                  </div>

                  <div className="text-center p-6 bg-green-50 rounded-lg">
                    <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-2" />
                    <div className="text-3xl font-bold text-green-600 mb-1">
                      {Object.values(JSON.parse(localStorage.getItem('dailyProgress') || '{}')).reduce((acc: number, day: any) => acc + day.completed, 0)}
                    </div>
                    <div className="text-sm text-gray-600">Exercícios Completos</div>
                  </div>

                  <div className="text-center p-6 bg-blue-50 rounded-lg">
                    <Target className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                    <div className="text-3xl font-bold text-blue-600 mb-1">{results.length}</div>
                    <div className="text-sm text-gray-600">Quizzes Realizados</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-lg">Conquistas</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { title: "Primeiro Passo", description: "Complete seu primeiro quiz", achieved: results.length >= 1 },
                      { title: "Comprometido", description: "Mantenha 7 dias de sequência", achieved: streak >= 7 },
                      { title: "Dedicado", description: "Complete 30 exercícios", achieved: Object.values(JSON.parse(localStorage.getItem('dailyProgress') || '{}')).reduce((acc: number, day: any) => acc + day.completed, 0) >= 30 },
                      { title: "Explorador", description: "Complete todos os 4 quizzes", achieved: results.length >= 4 }
                    ].map((achievement, index) => (
                      <Card key={index} className={`p-4 ${achievement.achieved ? 'bg-green-50 border-green-200' : 'bg-gray-50'}`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            achievement.achieved ? 'bg-green-100' : 'bg-gray-200'
                          }`}>
                            {achievement.achieved ? (
                              <CheckCircle2 className="w-5 h-5 text-green-600" />
                            ) : (
                              <Award className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-bold">{achievement.title}</h4>
                            <p className="text-sm text-gray-600">{achievement.description}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
