import { QuizType, QuizResult, QuizAnswer, Question } from "./types";
import { getQuestionsByType } from "./questions";

// Função para calcular o resultado do quiz
export function calculateQuizResult(
  quizType: QuizType,
  answers: QuizAnswer[]
): QuizResult {
  const questions = getQuestionsByType(quizType);
  
  // Calcular pontuação por categoria
  const categories: { [key: string]: { total: number; count: number; weight: number } } = {};
  
  answers.forEach((answer) => {
    const question = questions.find((q) => q.id === answer.questionId);
    if (!question) return;

    const category = question.category;
    if (!categories[category]) {
      categories[category] = { total: 0, count: 0, weight: 0 };
    }

    let normalizedValue = 0;
    
    if (question.type === "scale") {
      normalizedValue = typeof answer.value === "number" ? answer.value : 0;
    } else if (question.type === "yesno") {
      normalizedValue = answer.value === "yes" ? 5 : 1;
    } else if (question.type === "multiple") {
      // Para múltipla escolha, atribuir valores baseados na ordem
      const optionIndex = question.options?.indexOf(answer.value as string) || 0;
      normalizedValue = optionIndex + 1;
    }

    categories[category].total += normalizedValue * question.weight;
    categories[category].weight += question.weight;
    categories[category].count += 1;
  });

  // Calcular pontuação geral (0-100)
  let totalScore = 0;
  let totalWeight = 0;

  Object.values(categories).forEach((cat) => {
    if (cat.weight > 0) {
      totalScore += cat.total;
      totalWeight += cat.weight * 5; // Máximo possível por peso
    }
  });

  const score = totalWeight > 0 ? (totalScore / totalWeight) * 100 : 0;

  // Determinar nível baseado no tipo de quiz
  let level: "low" | "medium" | "high";
  
  if (quizType === "trauma") {
    // Para trauma, score alto = mais trauma
    level = score < 40 ? "low" : score < 70 ? "medium" : "high";
  } else if (quizType === "tdah") {
    // Para TDAH, score alto = mais sinais
    level = score < 40 ? "low" : score < 70 ? "medium" : "high";
  } else if (quizType === "eq") {
    // Para EQ, score alto = melhor
    level = score < 40 ? "low" : score < 70 ? "medium" : "high";
  } else {
    // Para bem-estar, score alto = melhor
    level = score < 40 ? "low" : score < 70 ? "medium" : "high";
  }

  // Normalizar categorias para 0-100
  const normalizedCategories: { [key: string]: number } = {};
  Object.entries(categories).forEach(([key, value]) => {
    normalizedCategories[key] = value.weight > 0 
      ? (value.total / (value.weight * 5)) * 100 
      : 0;
  });

  // Gerar insights baseados no tipo de quiz e resultados
  const { strengths, challenges, recommendations } = generateInsights(
    quizType,
    level,
    normalizedCategories
  );

  return {
    quizType,
    score: Math.round(score),
    level,
    categories: normalizedCategories,
    strengths,
    challenges,
    recommendations,
    timestamp: new Date()
  };
}

// Função para gerar insights personalizados
function generateInsights(
  quizType: QuizType,
  level: "low" | "medium" | "high",
  categories: { [key: string]: number }
): {
  strengths: string[];
  challenges: string[];
  recommendations: string[];
} {
  const insights = {
    trauma: {
      low: {
        strengths: [
          "Você teve experiências positivas na infância que contribuem para sua estabilidade emocional",
          "Você desenvolveu uma base sólida de segurança e confiança",
          "Suas relações familiares proporcionaram um ambiente acolhedor"
        ],
        challenges: [
          "Mesmo com uma infância positiva, todos temos áreas para crescer",
          "Continue desenvolvendo sua autoconsciência emocional"
        ],
        recommendations: [
          "Pratique gratidão pelas experiências positivas da sua infância",
          "Use sua base emocional sólida para apoiar outras pessoas",
          "Continue investindo em seu desenvolvimento pessoal"
        ]
      },
      medium: {
        strengths: [
          "Você demonstra resiliência ao lidar com experiências passadas",
          "Você está consciente de padrões que podem ter origem na infância",
          "Você tem capacidade de reflexão sobre suas experiências"
        ],
        challenges: [
          "Algumas experiências da infância podem estar influenciando seus relacionamentos atuais",
          "Você pode ter padrões emocionais que merecem atenção",
          "Certos gatilhos emocionais podem estar conectados ao passado"
        ],
        recommendations: [
          "Considere buscar apoio terapêutico para processar experiências passadas",
          "Pratique técnicas de regulação emocional diariamente",
          "Desenvolva relacionamentos saudáveis e seguros no presente",
          "Trabalhe na identificação e transformação de padrões limitantes"
        ]
      },
      high: {
        strengths: [
          "Você tem coragem de reconhecer experiências difíceis",
          "Sua consciência sobre o impacto do passado é um primeiro passo importante",
          "Você está buscando compreensão e crescimento"
        ],
        challenges: [
          "Experiências significativas da infância podem estar impactando sua vida atual",
          "Você pode ter dificuldades em confiar e se conectar com outras pessoas",
          "Padrões emocionais intensos podem estar presentes no dia a dia"
        ],
        recommendations: [
          "Busque acompanhamento profissional com psicólogo ou terapeuta especializado",
          "Pratique autocompaixão - você não é responsável pelo que aconteceu",
          "Desenvolva uma rede de apoio segura e confiável",
          "Explore técnicas de trauma como EMDR ou terapia somática",
          "Seja paciente consigo mesmo - a cura é um processo gradual"
        ]
      }
    },
    tdah: {
      low: {
        strengths: [
          "Você demonstra boa capacidade de concentração e foco",
          "Você consegue organizar suas tarefas e responsabilidades efetivamente",
          "Você tem controle sobre seus impulsos e reações"
        ],
        challenges: [
          "Todos temos momentos de desatenção ocasionais",
          "Continue desenvolvendo suas habilidades organizacionais"
        ],
        recommendations: [
          "Mantenha suas rotinas e sistemas de organização atuais",
          "Continue praticando técnicas de produtividade",
          "Esteja atento a mudanças em seus padrões de atenção"
        ]
      },
      medium: {
        strengths: [
          "Você está consciente de seus desafios de atenção e organização",
          "Você tem momentos de foco e produtividade",
          "Você busca entender melhor seu funcionamento"
        ],
        challenges: [
          "Você apresenta alguns sinais que podem indicar desatenção ou impulsividade",
          "Organização e gestão de tempo podem ser desafiadoras",
          "Você pode ter dificuldade em manter o foco em tarefas longas"
        ],
        recommendations: [
          "Considere uma avaliação profissional com psiquiatra ou neurologista",
          "Implemente sistemas de organização visual (listas, lembretes, timers)",
          "Pratique técnicas de foco como Pomodoro",
          "Minimize distrações no ambiente de trabalho",
          "Estabeleça rotinas consistentes"
        ]
      },
      high: {
        strengths: [
          "Você reconhece padrões que podem estar impactando sua vida",
          "Você tem criatividade e energia que podem ser canalizadas positivamente",
          "Você está buscando compreensão e soluções"
        ],
        challenges: [
          "Você apresenta vários sinais que podem indicar TDAH",
          "Desatenção, impulsividade ou hiperatividade podem estar afetando sua vida",
          "Você pode ter dificuldades significativas em organização e foco"
        ],
        recommendations: [
          "Busque avaliação profissional urgente com psiquiatra especializado em TDAH",
          "Considere tratamento multimodal (medicação + terapia comportamental)",
          "Implemente estratégias de organização e gestão de tempo",
          "Eduque-se sobre TDAH - conhecimento é poder",
          "Busque apoio de grupos e comunidades de pessoas com TDAH",
          "Seja gentil consigo mesmo - TDAH é uma condição neurobiológica, não uma falha de caráter"
        ]
      }
    },
    eq: {
      low: {
        strengths: [
          "Você está buscando desenvolver sua inteligência emocional",
          "Você reconhece que há espaço para crescimento",
          "Você tem potencial para desenvolver essas habilidades"
        ],
        challenges: [
          "Você pode ter dificuldade em identificar e expressar suas emoções",
          "Relacionamentos interpessoais podem ser desafiadores",
          "Você pode ter dificuldade em lidar com situações emocionalmente intensas"
        ],
        recommendations: [
          "Pratique o reconhecimento de emoções diariamente",
          "Desenvolva vocabulário emocional - nomeie o que sente",
          "Busque terapia para desenvolver habilidades emocionais",
          "Pratique escuta ativa e empatia",
          "Leia sobre inteligência emocional e aplique os conceitos"
        ]
      },
      medium: {
        strengths: [
          "Você tem consciência emocional em desenvolvimento",
          "Você demonstra empatia em algumas situações",
          "Você está trabalhando em suas habilidades sociais"
        ],
        challenges: [
          "Você pode ter dificuldade em algumas áreas da inteligência emocional",
          "Autocontrole ou gestão de emoções podem ser desafiadores",
          "Relacionamentos podem ter altos e baixos"
        ],
        recommendations: [
          "Continue desenvolvendo autoconsciência através de journaling",
          "Pratique técnicas de regulação emocional (respiração, mindfulness)",
          "Trabalhe na comunicação assertiva",
          "Busque feedback de pessoas próximas",
          "Invista em relacionamentos significativos"
        ]
      },
      high: {
        strengths: [
          "Você tem excelente autoconsciência emocional",
          "Você demonstra empatia e compreensão pelos outros",
          "Você gerencia bem suas emoções e relacionamentos",
          "Você tem habilidades sociais desenvolvidas"
        ],
        challenges: [
          "Continue aprimorando suas habilidades",
          "Não se acomode - sempre há espaço para crescimento"
        ],
        recommendations: [
          "Use suas habilidades para ajudar e inspirar outros",
          "Continue praticando mindfulness e autoconhecimento",
          "Seja mentor de pessoas que estão desenvolvendo IE",
          "Mantenha relacionamentos saudáveis e nutritivos",
          "Continue aprendendo sobre emoções e comportamento humano"
        ]
      }
    },
    wellbeing: {
      low: {
        strengths: [
          "Você está reconhecendo que precisa de mudanças",
          "Você está buscando melhorar seu bem-estar",
          "Você tem potencial para transformação"
        ],
        challenges: [
          "Seu bem-estar geral está comprometido em várias áreas",
          "Você pode estar enfrentando estresse, cansaço ou dificuldades emocionais",
          "Hábitos de sono, alimentação ou exercício podem precisar de atenção"
        ],
        recommendations: [
          "Busque apoio profissional - psicólogo, médico ou nutricionista",
          "Comece com pequenas mudanças: 10 minutos de caminhada, 8h de sono",
          "Priorize autocuidado básico: alimentação, sono, hidratação",
          "Reduza estressores quando possível",
          "Construa uma rede de apoio social",
          "Seja paciente - mudanças levam tempo"
        ]
      },
      medium: {
        strengths: [
          "Você tem algumas áreas de bem-estar funcionando bem",
          "Você está consciente de onde precisa melhorar",
          "Você tem recursos para fazer mudanças"
        ],
        challenges: [
          "Algumas áreas do seu bem-estar precisam de atenção",
          "Você pode estar negligenciando sono, exercício ou autocuidado",
          "Estresse ou ansiedade podem estar presentes"
        ],
        recommendations: [
          "Identifique as áreas mais críticas e foque nelas primeiro",
          "Estabeleça rotina de sono consistente",
          "Incorpore movimento regular na sua rotina",
          "Pratique técnicas de gestão de estresse",
          "Cultive relacionamentos significativos",
          "Reserve tempo para atividades prazerosas"
        ]
      },
      high: {
        strengths: [
          "Você tem excelente bem-estar geral",
          "Você cuida bem de si mesmo em múltiplas áreas",
          "Você tem hábitos saudáveis estabelecidos",
          "Você gerencia bem estresse e emoções"
        ],
        challenges: [
          "Continue mantendo seus hábitos saudáveis",
          "Não se acomode - bem-estar requer manutenção contínua"
        ],
        recommendations: [
          "Mantenha suas rotinas saudáveis atuais",
          "Continue priorizando autocuidado",
          "Inspire e apoie outras pessoas em sua jornada",
          "Explore novas formas de crescimento pessoal",
          "Celebre suas conquistas e progresso"
        ]
      }
    }
  };

  const quizInsights = insights[quizType][level];
  
  return {
    strengths: quizInsights.strengths,
    challenges: quizInsights.challenges,
    recommendations: quizInsights.recommendations
  };
}

// Função para obter descrição do nível
export function getLevelDescription(quizType: QuizType, level: "low" | "medium" | "high"): string {
  const descriptions = {
    trauma: {
      low: "Baixo impacto de experiências adversas na infância",
      medium: "Impacto moderado de experiências da infância",
      high: "Impacto significativo de experiências adversas na infância"
    },
    tdah: {
      low: "Poucos sinais de TDAH",
      medium: "Sinais moderados que podem indicar TDAH",
      high: "Sinais significativos que sugerem avaliação profissional para TDAH"
    },
    eq: {
      low: "Inteligência emocional em desenvolvimento",
      medium: "Inteligência emocional moderada",
      high: "Alta inteligência emocional"
    },
    wellbeing: {
      low: "Bem-estar geral necessita atenção",
      medium: "Bem-estar geral moderado",
      high: "Excelente bem-estar geral"
    }
  };

  return descriptions[quizType][level];
}
