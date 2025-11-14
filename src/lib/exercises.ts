import { DailyExercise } from "./types";

// Banco de exercícios diários por categoria

export const traumaExercises: DailyExercise[] = [
  {
    id: "trauma_ex_1",
    title: "Respiração de Ancoragem",
    description: "Pratique 5 minutos de respiração profunda. Inspire por 4 segundos, segure por 4, expire por 6. Isso ajuda a regular o sistema nervoso.",
    duration: "5 min",
    category: "trauma",
    completed: false
  },
  {
    id: "trauma_ex_2",
    title: "Journaling de Gratidão",
    description: "Escreva 3 coisas boas que aconteceram hoje, por menores que sejam. Isso ajuda a reprogramar o cérebro para notar o positivo.",
    duration: "10 min",
    category: "trauma",
    completed: false
  },
  {
    id: "trauma_ex_3",
    title: "Afirmação de Segurança",
    description: "Repita em voz alta: 'Eu estou seguro(a) agora. O passado não define meu presente. Eu mereço paz e amor.'",
    duration: "3 min",
    category: "trauma",
    completed: false
  },
  {
    id: "trauma_ex_4",
    title: "Conexão com o Presente",
    description: "Técnica 5-4-3-2-1: Identifique 5 coisas que vê, 4 que toca, 3 que ouve, 2 que cheira, 1 que saboreia. Isso traz você para o momento presente.",
    duration: "7 min",
    category: "trauma",
    completed: false
  },
  {
    id: "trauma_ex_5",
    title: "Carta para Seu Eu Criança",
    description: "Escreva uma carta gentil para você quando criança, oferecendo o conforto e validação que você precisava.",
    duration: "15 min",
    category: "trauma",
    completed: false
  }
];

export const tdahExercises: DailyExercise[] = [
  {
    id: "tdah_ex_1",
    title: "Técnica Pomodoro",
    description: "Trabalhe focado por 25 minutos, depois faça 5 minutos de pausa. Use um timer. Isso ajuda a manter o foco sem sobrecarregar.",
    duration: "30 min",
    category: "tdah",
    completed: false
  },
  {
    id: "tdah_ex_2",
    title: "Lista de 3 Prioridades",
    description: "Escolha apenas 3 tarefas principais para hoje. Escreva-as em um post-it visível. Foque apenas nelas.",
    duration: "5 min",
    category: "tdah",
    completed: false
  },
  {
    id: "tdah_ex_3",
    title: "Organização Visual",
    description: "Tire uma foto do seu espaço de trabalho. Identifique 3 distrações visuais e remova-as. Um ambiente limpo ajuda o foco.",
    duration: "10 min",
    category: "tdah",
    completed: false
  },
  {
    id: "tdah_ex_4",
    title: "Movimento Consciente",
    description: "Faça 10 minutos de caminhada ou alongamento. O movimento ajuda a regular a hiperatividade e melhora o foco.",
    duration: "10 min",
    category: "tdah",
    completed: false
  },
  {
    id: "tdah_ex_5",
    title: "Checklist de Rotina",
    description: "Crie um checklist visual para sua rotina matinal ou noturna. Marque cada item conforme completa. Rotinas ajudam a compensar dificuldades de organização.",
    duration: "15 min",
    category: "tdah",
    completed: false
  }
];

export const eqExercises: DailyExercise[] = [
  {
    id: "eq_ex_1",
    title: "Check-in Emocional",
    description: "Pare e pergunte: 'O que estou sentindo agora?' Nomeie a emoção sem julgamento. Apenas observe e reconheça.",
    duration: "3 min",
    category: "eq",
    completed: false
  },
  {
    id: "eq_ex_2",
    title: "Prática de Empatia",
    description: "Pense em alguém que te irritou hoje. Tente imaginar o que essa pessoa pode estar sentindo ou passando. Pratique ver pela perspectiva dela.",
    duration: "5 min",
    category: "eq",
    completed: false
  },
  {
    id: "eq_ex_3",
    title: "Comunicação Assertiva",
    description: "Pratique expressar uma necessidade usando a fórmula: 'Eu sinto [emoção] quando [situação] porque [razão]. Eu preciso [necessidade].'",
    duration: "10 min",
    category: "eq",
    completed: false
  },
  {
    id: "eq_ex_4",
    title: "Regulação Emocional",
    description: "Quando sentir uma emoção intensa, pause. Respire fundo 3 vezes. Pergunte: 'O que essa emoção está tentando me dizer?'",
    duration: "5 min",
    category: "eq",
    completed: false
  },
  {
    id: "eq_ex_5",
    title: "Gratidão Relacional",
    description: "Envie uma mensagem genuína de agradecimento para alguém. Seja específico sobre o que você aprecia nessa pessoa.",
    duration: "7 min",
    category: "eq",
    completed: false
  }
];

export const wellbeingExercises: DailyExercise[] = [
  {
    id: "wellbeing_ex_1",
    title: "Higiene do Sono",
    description: "Desligue telas 30 minutos antes de dormir. Leia um livro ou pratique respiração. Seu cérebro precisa de tempo para desacelerar.",
    duration: "30 min",
    category: "wellbeing",
    completed: false
  },
  {
    id: "wellbeing_ex_2",
    title: "Movimento Diário",
    description: "Faça 15 minutos de qualquer movimento que você goste: dança, caminhada, yoga, alongamento. O importante é se mover.",
    duration: "15 min",
    category: "wellbeing",
    completed: false
  },
  {
    id: "wellbeing_ex_3",
    title: "Hidratação Consciente",
    description: "Beba 8 copos de água hoje. Configure lembretes no celular. Desidratação afeta energia e humor.",
    duration: "Todo o dia",
    category: "wellbeing",
    completed: false
  },
  {
    id: "wellbeing_ex_4",
    title: "Pausa de Tela",
    description: "A cada hora de tela, faça 5 minutos de pausa. Olhe para longe, estique o corpo, respire. Seus olhos e mente agradecem.",
    duration: "5 min/hora",
    category: "wellbeing",
    completed: false
  },
  {
    id: "wellbeing_ex_5",
    title: "Conexão Social",
    description: "Tenha uma conversa significativa com alguém hoje. Não superficial - pergunte como a pessoa realmente está e ouça com atenção.",
    duration: "20 min",
    category: "wellbeing",
    completed: false
  }
];

// Frases motivacionais por categoria
export const motivationalQuotes = {
  trauma: [
    "Você não é o que aconteceu com você. Você é o que escolhe se tornar.",
    "Cura não significa que o dano nunca existiu. Significa que ele não controla mais sua vida.",
    "Sua história não é sua sentença. É seu ponto de partida.",
    "Você sobreviveu a 100% dos seus piores dias. Você é mais forte do que imagina.",
    "Gentileza com você mesmo não é luxo, é necessidade."
  ],
  tdah: [
    "Seu cérebro funciona diferente, não pior. Encontre seus sistemas, não os padrões dos outros.",
    "TDAH não é falta de atenção, é atenção em tudo ao mesmo tempo. Você só precisa de estrutura.",
    "Pequenos sistemas consistentes vencem grandes esforços esporádicos.",
    "Você não é preguiçoso. Você não é burro. Seu cérebro só precisa de estratégias diferentes.",
    "Celebre os pequenos progressos. Eles são grandes vitórias para um cérebro TDAH."
  ],
  eq: [
    "Sentir profundamente não é fraqueza, é superpoder quando você aprende a navegar.",
    "Inteligência emocional não é sobre controlar emoções, é sobre compreendê-las.",
    "Empatia é uma ponte, não uma prisão. Você pode entender sem carregar o peso dos outros.",
    "Nomear o que você sente é o primeiro passo para transformá-lo.",
    "Relacionamentos saudáveis começam com o relacionamento que você tem consigo mesmo."
  ],
  wellbeing: [
    "Autocuidado não é egoísmo. Você não pode servir de um copo vazio.",
    "Pequenos hábitos diários criam grandes transformações ao longo do tempo.",
    "Seu corpo não é uma máquina. Ele precisa de descanso, movimento e nutrição.",
    "Bem-estar não é destino, é jornada diária. Seja gentil com seu processo.",
    "Você merece se sentir bem. Não é luxo, é direito básico."
  ]
};

// Função para obter exercícios por tipo de quiz
export function getExercisesByType(quizType: string): DailyExercise[] {
  switch (quizType) {
    case "trauma":
      return traumaExercises;
    case "tdah":
      return tdahExercises;
    case "eq":
      return eqExercises;
    case "wellbeing":
      return wellbeingExercises;
    default:
      return [];
  }
}

// Função para obter frase motivacional aleatória
export function getRandomQuote(quizType: string): string {
  const quotes = motivationalQuotes[quizType as keyof typeof motivationalQuotes] || motivationalQuotes.wellbeing;
  return quotes[Math.floor(Math.random() * quotes.length)];
}
