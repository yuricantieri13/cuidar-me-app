import { Question, QuizType } from "./types";

// Banco de perguntas - Trauma de Infância
export const traumaQuestions: Question[] = [
  {
    id: "trauma_1",
    text: "Durante sua infância, você se sentia seguro(a) e protegido(a) em casa?",
    type: "scale",
    category: "seguranca_familiar",
    weight: 3,
    scaleLabels: {
      min: "Nunca me senti seguro(a)",
      max: "Sempre me senti seguro(a)"
    }
  },
  {
    id: "trauma_2",
    text: "Seus pais ou responsáveis demonstravam afeto e carinho regularmente?",
    type: "scale",
    category: "afeto_parental",
    weight: 3,
    scaleLabels: {
      min: "Nunca demonstravam",
      max: "Sempre demonstravam"
    }
  },
  {
    id: "trauma_3",
    text: "Você presenciou discussões ou conflitos intensos entre seus pais/responsáveis?",
    type: "scale",
    category: "conflitos_familiares",
    weight: 2,
    scaleLabels: {
      min: "Nunca presenciei",
      max: "Presenciei frequentemente"
    }
  },
  {
    id: "trauma_4",
    text: "Você se sentia ouvido(a) e compreendido(a) quando expressava suas emoções?",
    type: "scale",
    category: "validacao_emocional",
    weight: 3,
    scaleLabels: {
      min: "Nunca me sentia ouvido(a)",
      max: "Sempre me sentia ouvido(a)"
    }
  },
  {
    id: "trauma_5",
    text: "Houve momentos em que você se sentiu abandonado(a) ou negligenciado(a)?",
    type: "scale",
    category: "negligencia",
    weight: 3,
    scaleLabels: {
      min: "Nunca me senti assim",
      max: "Frequentemente me sentia assim"
    }
  },
  {
    id: "trauma_6",
    text: "Você foi criticado(a) ou humilhado(a) com frequência durante a infância?",
    type: "scale",
    category: "abuso_emocional",
    weight: 3,
    scaleLabels: {
      min: "Nunca fui criticado(a)",
      max: "Fui criticado(a) frequentemente"
    }
  },
  {
    id: "trauma_7",
    text: "Você tinha medo de algum membro da família?",
    type: "scale",
    category: "medo_familiar",
    weight: 3,
    scaleLabels: {
      min: "Nunca tive medo",
      max: "Tinha muito medo"
    }
  },
  {
    id: "trauma_8",
    text: "Seus pais ou responsáveis tinham problemas com álcool ou drogas?",
    type: "yesno",
    category: "substancias_familia",
    weight: 2
  },
  {
    id: "trauma_9",
    text: "Você se sentia responsável por cuidar de outras pessoas na família?",
    type: "scale",
    category: "parentificacao",
    weight: 2,
    scaleLabels: {
      min: "Nunca me senti responsável",
      max: "Sempre me senti responsável"
    }
  },
  {
    id: "trauma_10",
    text: "Você teve experiências de separação ou perda significativa na infância?",
    type: "yesno",
    category: "perda_separacao",
    weight: 2
  },
  {
    id: "trauma_11",
    text: "Como você descreveria o ambiente emocional da sua casa durante a infância?",
    type: "multiple",
    category: "ambiente_emocional",
    weight: 2,
    options: [
      "Calmo e acolhedor",
      "Tenso e imprevisível",
      "Frio e distante",
      "Caótico e instável"
    ]
  },
  {
    id: "trauma_12",
    text: "Você se sentia aceito(a) pelo que você era?",
    type: "scale",
    category: "aceitacao",
    weight: 3,
    scaleLabels: {
      min: "Nunca me senti aceito(a)",
      max: "Sempre me senti aceito(a)"
    }
  },
  {
    id: "trauma_13",
    text: "Hoje, você percebe padrões de relacionamento que podem ter origem na infância?",
    type: "scale",
    category: "padroes_adultos",
    weight: 2,
    scaleLabels: {
      min: "Não percebo padrões",
      max: "Percebo claramente"
    }
  },
  {
    id: "trauma_14",
    text: "Você tem dificuldade em confiar nas pessoas?",
    type: "scale",
    category: "confianca",
    weight: 2,
    scaleLabels: {
      min: "Confio facilmente",
      max: "Tenho muita dificuldade"
    }
  },
  {
    id: "trauma_15",
    text: "Você se sente confortável expressando suas necessidades e limites?",
    type: "scale",
    category: "assertividade",
    weight: 2,
    scaleLabels: {
      min: "Muito desconfortável",
      max: "Muito confortável"
    }
  }
];

// Banco de perguntas - TDAH Adulto
export const tdahQuestions: Question[] = [
  {
    id: "tdah_1",
    text: "Com que frequência você tem dificuldade para terminar tarefas que exigem concentração?",
    type: "scale",
    category: "atencao",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_2",
    text: "Com que frequência você se distrai facilmente com estímulos externos?",
    type: "scale",
    category: "atencao",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_3",
    text: "Você tem dificuldade para organizar tarefas e atividades?",
    type: "scale",
    category: "organizacao",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_4",
    text: "Com que frequência você adia ou evita tarefas que exigem esforço mental prolongado?",
    type: "scale",
    category: "procrastinacao",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_5",
    text: "Você perde objetos necessários para tarefas ou atividades (chaves, carteira, celular)?",
    type: "scale",
    category: "organizacao",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_6",
    text: "Você tem dificuldade para manter a atenção em conversas?",
    type: "scale",
    category: "atencao",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_7",
    text: "Com que frequência você age impulsivamente sem pensar nas consequências?",
    type: "scale",
    category: "impulsividade",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_8",
    text: "Você interrompe ou se intromete em conversas ou atividades de outras pessoas?",
    type: "scale",
    category: "impulsividade",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_9",
    text: "Você tem dificuldade para esperar sua vez?",
    type: "scale",
    category: "impulsividade",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_10",
    text: "Você se sente inquieto(a) ou tem necessidade de se movimentar constantemente?",
    type: "scale",
    category: "hiperatividade",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_11",
    text: "Você tem dificuldade para relaxar ou fazer atividades tranquilas?",
    type: "scale",
    category: "hiperatividade",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_12",
    text: "Você fala excessivamente?",
    type: "scale",
    category: "hiperatividade",
    weight: 1,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_13",
    text: "Com que frequência você esquece compromissos ou obrigações?",
    type: "scale",
    category: "memoria",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_14",
    text: "Você tem dificuldade para seguir instruções ou completar trabalhos?",
    type: "scale",
    category: "execucao",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_15",
    text: "Você muda frequentemente de uma atividade para outra sem terminar?",
    type: "scale",
    category: "persistencia",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_16",
    text: "Você tem dificuldade para gerenciar seu tempo?",
    type: "scale",
    category: "organizacao",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_17",
    text: "Você se sente sobrecarregado(a) facilmente por tarefas do dia a dia?",
    type: "scale",
    category: "sobrecarga",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Muito frequentemente"
    }
  },
  {
    id: "tdah_18",
    text: "Esses sintomas afetam significativamente sua vida pessoal ou profissional?",
    type: "scale",
    category: "impacto",
    weight: 3,
    scaleLabels: {
      min: "Não afetam",
      max: "Afetam muito"
    }
  }
];

// Banco de perguntas - Inteligência Emocional
export const eqQuestions: Question[] = [
  {
    id: "eq_1",
    text: "Você consegue identificar e nomear suas emoções com facilidade?",
    type: "scale",
    category: "autoconsciencia",
    weight: 3,
    scaleLabels: {
      min: "Muito difícil",
      max: "Muito fácil"
    }
  },
  {
    id: "eq_2",
    text: "Você percebe como suas emoções influenciam seus pensamentos e comportamentos?",
    type: "scale",
    category: "autoconsciencia",
    weight: 3,
    scaleLabels: {
      min: "Nunca percebo",
      max: "Sempre percebo"
    }
  },
  {
    id: "eq_3",
    text: "Você conhece seus pontos fortes e limitações?",
    type: "scale",
    category: "autoconsciencia",
    weight: 2,
    scaleLabels: {
      min: "Não conheço",
      max: "Conheço muito bem"
    }
  },
  {
    id: "eq_4",
    text: "Você consegue manter a calma em situações estressantes?",
    type: "scale",
    category: "autocontrole",
    weight: 3,
    scaleLabels: {
      min: "Nunca consigo",
      max: "Sempre consigo"
    }
  },
  {
    id: "eq_5",
    text: "Você controla impulsos e reações emocionais intensas?",
    type: "scale",
    category: "autocontrole",
    weight: 3,
    scaleLabels: {
      min: "Nunca controlo",
      max: "Sempre controlo"
    }
  },
  {
    id: "eq_6",
    text: "Você se adapta bem a mudanças e situações inesperadas?",
    type: "scale",
    category: "adaptabilidade",
    weight: 2,
    scaleLabels: {
      min: "Muito mal",
      max: "Muito bem"
    }
  },
  {
    id: "eq_7",
    text: "Você mantém uma atitude positiva mesmo diante de dificuldades?",
    type: "scale",
    category: "otimismo",
    weight: 2,
    scaleLabels: {
      min: "Nunca mantenho",
      max: "Sempre mantenho"
    }
  },
  {
    id: "eq_8",
    text: "Você consegue perceber e entender as emoções das outras pessoas?",
    type: "scale",
    category: "empatia",
    weight: 3,
    scaleLabels: {
      min: "Muito difícil",
      max: "Muito fácil"
    }
  },
  {
    id: "eq_9",
    text: "Você se coloca no lugar do outro antes de julgar?",
    type: "scale",
    category: "empatia",
    weight: 3,
    scaleLabels: {
      min: "Nunca faço isso",
      max: "Sempre faço isso"
    }
  },
  {
    id: "eq_10",
    text: "Você demonstra interesse genuíno pelas preocupações dos outros?",
    type: "scale",
    category: "empatia",
    weight: 2,
    scaleLabels: {
      min: "Nunca demonstro",
      max: "Sempre demonstro"
    }
  },
  {
    id: "eq_11",
    text: "Você se comunica de forma clara e assertiva?",
    type: "scale",
    category: "habilidades_sociais",
    weight: 3,
    scaleLabels: {
      min: "Muito mal",
      max: "Muito bem"
    }
  },
  {
    id: "eq_12",
    text: "Você consegue resolver conflitos de forma construtiva?",
    type: "scale",
    category: "habilidades_sociais",
    weight: 3,
    scaleLabels: {
      min: "Nunca consigo",
      max: "Sempre consigo"
    }
  },
  {
    id: "eq_13",
    text: "Você trabalha bem em equipe e colabora com os outros?",
    type: "scale",
    category: "habilidades_sociais",
    weight: 2,
    scaleLabels: {
      min: "Muito mal",
      max: "Muito bem"
    }
  },
  {
    id: "eq_14",
    text: "Você consegue influenciar e inspirar outras pessoas positivamente?",
    type: "scale",
    category: "influencia",
    weight: 2,
    scaleLabels: {
      min: "Nunca consigo",
      max: "Sempre consigo"
    }
  },
  {
    id: "eq_15",
    text: "Você estabelece e mantém relacionamentos saudáveis?",
    type: "scale",
    category: "relacionamentos",
    weight: 3,
    scaleLabels: {
      min: "Muito difícil",
      max: "Muito fácil"
    }
  },
  {
    id: "eq_16",
    text: "Você pede ajuda quando precisa?",
    type: "scale",
    category: "vulnerabilidade",
    weight: 2,
    scaleLabels: {
      min: "Nunca peço",
      max: "Sempre peço"
    }
  },
  {
    id: "eq_17",
    text: "Você aceita feedback e críticas construtivas?",
    type: "scale",
    category: "crescimento",
    weight: 2,
    scaleLabels: {
      min: "Nunca aceito",
      max: "Sempre aceito"
    }
  },
  {
    id: "eq_18",
    text: "Você celebra as conquistas dos outros sem sentir inveja?",
    type: "scale",
    category: "generosidade",
    weight: 2,
    scaleLabels: {
      min: "Nunca celebro",
      max: "Sempre celebro"
    }
  },
  {
    id: "eq_19",
    text: "Você expressa gratidão regularmente?",
    type: "scale",
    category: "gratidao",
    weight: 1,
    scaleLabels: {
      min: "Nunca expresso",
      max: "Sempre expresso"
    }
  },
  {
    id: "eq_20",
    text: "Você se sente confiante em suas habilidades emocionais?",
    type: "scale",
    category: "autoconfianca",
    weight: 2,
    scaleLabels: {
      min: "Nada confiante",
      max: "Muito confiante"
    }
  }
];

// Banco de perguntas - Bem-estar Geral
export const wellbeingQuestions: Question[] = [
  {
    id: "wellbeing_1",
    text: "Como você avalia a qualidade do seu sono?",
    type: "scale",
    category: "sono",
    weight: 3,
    scaleLabels: {
      min: "Muito ruim",
      max: "Excelente"
    }
  },
  {
    id: "wellbeing_2",
    text: "Você acorda descansado(a) e com energia?",
    type: "scale",
    category: "sono",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Sempre"
    }
  },
  {
    id: "wellbeing_3",
    text: "Com que frequência você se sente estressado(a)?",
    type: "scale",
    category: "estresse",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Constantemente"
    }
  },
  {
    id: "wellbeing_4",
    text: "Você consegue gerenciar o estresse do dia a dia?",
    type: "scale",
    category: "estresse",
    weight: 3,
    scaleLabels: {
      min: "Nunca consigo",
      max: "Sempre consigo"
    }
  },
  {
    id: "wellbeing_5",
    text: "Como está seu nível de energia durante o dia?",
    type: "scale",
    category: "energia",
    weight: 3,
    scaleLabels: {
      min: "Muito baixo",
      max: "Muito alto"
    }
  },
  {
    id: "wellbeing_6",
    text: "Você pratica atividade física regularmente?",
    type: "scale",
    category: "habitos",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Diariamente"
    }
  },
  {
    id: "wellbeing_7",
    text: "Como você avalia sua alimentação?",
    type: "scale",
    category: "habitos",
    weight: 2,
    scaleLabels: {
      min: "Muito ruim",
      max: "Muito saudável"
    }
  },
  {
    id: "wellbeing_8",
    text: "Você dedica tempo para atividades que te trazem prazer?",
    type: "scale",
    category: "lazer",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Frequentemente"
    }
  },
  {
    id: "wellbeing_9",
    text: "Como você se sente em relação aos seus relacionamentos pessoais?",
    type: "scale",
    category: "relacionamentos",
    weight: 3,
    scaleLabels: {
      min: "Muito insatisfeito(a)",
      max: "Muito satisfeito(a)"
    }
  },
  {
    id: "wellbeing_10",
    text: "Você se sente apoiado(a) por amigos e família?",
    type: "scale",
    category: "suporte_social",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Sempre"
    }
  },
  {
    id: "wellbeing_11",
    text: "Com que frequência você se sente ansioso(a)?",
    type: "scale",
    category: "emocoes",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Constantemente"
    }
  },
  {
    id: "wellbeing_12",
    text: "Com que frequência você se sente triste ou desanimado(a)?",
    type: "scale",
    category: "emocoes",
    weight: 3,
    scaleLabels: {
      min: "Nunca",
      max: "Constantemente"
    }
  },
  {
    id: "wellbeing_13",
    text: "Você se sente realizado(a) com sua vida profissional?",
    type: "scale",
    category: "realizacao",
    weight: 2,
    scaleLabels: {
      min: "Nada realizado(a)",
      max: "Muito realizado(a)"
    }
  },
  {
    id: "wellbeing_14",
    text: "Você tem um senso de propósito na vida?",
    type: "scale",
    category: "proposito",
    weight: 2,
    scaleLabels: {
      min: "Nenhum senso",
      max: "Forte senso"
    }
  },
  {
    id: "wellbeing_15",
    text: "Você pratica autocuidado regularmente?",
    type: "scale",
    category: "autocuidado",
    weight: 2,
    scaleLabels: {
      min: "Nunca",
      max: "Diariamente"
    }
  },
  {
    id: "wellbeing_16",
    text: "Como você avalia seu bem-estar geral neste momento?",
    type: "scale",
    category: "geral",
    weight: 3,
    scaleLabels: {
      min: "Muito ruim",
      max: "Excelente"
    }
  }
];

// Função para obter perguntas por tipo de quiz
export function getQuestionsByType(quizType: QuizType): Question[] {
  switch (quizType) {
    case "trauma":
      return traumaQuestions;
    case "tdah":
      return tdahQuestions;
    case "eq":
      return eqQuestions;
    case "wellbeing":
      return wellbeingQuestions;
    default:
      return [];
  }
}

// Função para obter informações do quiz
export function getQuizInfo(quizType: QuizType) {
  const quizInfo = {
    trauma: {
      title: "Trauma de Infância",
      description: "Identifique padrões emocionais originados na infância",
      icon: "Heart",
      color: "purple",
      duration: "5 min",
      questions: traumaQuestions.length
    },
    tdah: {
      title: "TDAH Adulto",
      description: "Avalie sinais de desatenção, impulsividade e hiperatividade",
      icon: "Brain",
      color: "blue",
      duration: "6 min",
      questions: tdahQuestions.length
    },
    eq: {
      title: "Inteligência Emocional",
      description: "Descubra seu nível de autoconsciência e empatia",
      icon: "Sparkles",
      color: "green",
      duration: "7 min",
      questions: eqQuestions.length
    },
    wellbeing: {
      title: "Bem-estar Geral",
      description: "Avalie seu sono, estresse e hábitos diários",
      icon: "TrendingUp",
      color: "orange",
      duration: "5 min",
      questions: wellbeingQuestions.length
    }
  };

  return quizInfo[quizType];
}
