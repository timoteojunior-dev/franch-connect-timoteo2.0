export type LevelId = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export const LEVELS: { id: LevelId; name: string; description: string; available: boolean }[] = [
  {
    id: "A1",
    name: "Débutant",
    description: "Apresentar-se, cumprimentar, falar da família e da rotina com frases simples.",
    available: true,
  },
  {
    id: "A2",
    name: "Élémentaire",
    description: "Contar acontecimentos passados, fazer compras, descrever lugares.",
    available: false,
  },
  {
    id: "B1",
    name: "Intermédiaire",
    description: "Dar opiniões, falar de projectos, compreender textos do quotidiano.",
    available: false,
  },
  {
    id: "B2",
    name: "Intermédiaire avancé",
    description: "Argumentar, debater e compreender textos complexos.",
    available: false,
  },
  {
    id: "C1",
    name: "Avancé",
    description: "Expressar-se com fluência em contextos académicos e profissionais.",
    available: false,
  },
  {
    id: "C2",
    name: "Maîtrise",
    description: "Dominar nuances, registos e estilo.",
    available: false,
  },
];

export type Exercise = { prompt: string; options: string[]; answer: number; explain: string };

export type Lesson = {
  slug: string;
  module: number;
  title: string;
  objective: string;
  goals: string[];
  vocab: { fr: string; pt: string }[];
  explanation: string[];
  examples: { fr: string; pt: string }[];
  exercises: Exercise[];
};

export const A1_LESSONS: Lesson[] = [
  {
    slug: "les-salutations",
    module: 1,
    title: "Les salutations",
    objective: "Cumprimentar, despedir-se e perguntar como alguém está.",
    goals: ["cumprimentar", "despedir-se", "perguntar como alguém está"],
    vocab: [
      { fr: "Bonjour", pt: "Bom dia / Olá" },
      { fr: "Bonsoir", pt: "Boa noite (ao chegar)" },
      { fr: "Salut", pt: "Olá (informal)" },
      { fr: "Au revoir", pt: "Adeus" },
      { fr: "À demain", pt: "Até amanhã" },
      { fr: "Comment ça va ?", pt: "Como estás?" },
      { fr: "Ça va bien, merci", pt: "Estou bem, obrigado" },
    ],
    explanation: [
      "Em francês usamos « Bonjour » durante o dia e « Bonsoir » à noite. « Salut » é informal — usa-o com colegas, não com professores.",
      "Com pessoas que não conheces ou em contexto formal, usa « vous »: « Comment allez-vous ? ». Com amigos, usa « tu »: « Comment vas-tu ? » ou simplesmente « Ça va ? ».",
    ],
    examples: [
      { fr: "Bonjour Madame, comment allez-vous ?", pt: "Bom dia senhora, como está?" },
      { fr: "Salut Tomás ! Ça va ?", pt: "Olá Tomás! Tudo bem?" },
      { fr: "Au revoir, à demain à l'école !", pt: "Adeus, até amanhã na escola!" },
    ],
    exercises: [
      {
        prompt: "Chegas à escola às 8h e vês o teu professor. O que dizes?",
        options: ["Salut !", "Bonjour Monsieur.", "Bonsoir."],
        answer: 1,
        explain: "Com um professor usamos o registo formal, e de manhã dizemos « Bonjour ».",
      },
      {
        prompt: "Como se diz « Até amanhã »?",
        options: ["À demain", "Au revoir", "À bientôt"],
        answer: 0,
        explain: "« Demain » significa amanhã.",
      },
      {
        prompt: "Qual é a forma formal de « Como estás? »",
        options: ["Ça va ?", "Comment vas-tu ?", "Comment allez-vous ?"],
        answer: 2,
        explain: "« Vous » é a forma de respeito.",
      },
    ],
  },
  {
    slug: "se-presenter",
    module: 1,
    title: "Se présenter",
    objective: "Dizer o nome, a idade, a nacionalidade e onde vives.",
    goals: ["dizer o nome", "dizer a idade", "dizer a nacionalidade e cidade"],
    vocab: [
      { fr: "Je m'appelle…", pt: "Chamo-me…" },
      { fr: "J'ai … ans", pt: "Tenho … anos" },
      { fr: "Je suis mozambicain / mozambicaine", pt: "Sou moçambicano / moçambicana" },
      { fr: "J'habite à Maputo", pt: "Moro em Maputo" },
      { fr: "Je suis étudiant(e)", pt: "Sou estudante" },
    ],
    explanation: [
      "Para a idade, o francês usa o verbo « avoir » (ter): « J'ai 17 ans ». Nunca digas « Je suis 17 ans ».",
      "Os adjectivos de nacionalidade concordam com o género: « mozambicain » (masculino), « mozambicaine » (feminino).",
    ],
    examples: [
      {
        fr: "Je m'appelle Amélia. J'ai 18 ans et j'habite à Beira.",
        pt: "Chamo-me Amélia. Tenho 18 anos e moro na Beira.",
      },
      {
        fr: "Je suis étudiant à l'université Eduardo Mondlane.",
        pt: "Sou estudante na Universidade Eduardo Mondlane.",
      },
    ],
    exercises: [
      {
        prompt: "Completa: « J'___ 16 ans. »",
        options: ["suis", "ai", "habite"],
        answer: 1,
        explain: "A idade exprime-se com « avoir »: j'ai.",
      },
      {
        prompt: "A Fátima diz: « Je suis ___ ».",
        options: ["mozambicain", "mozambicaine"],
        answer: 1,
        explain: "Feminino: acrescenta-se -e.",
      },
      {
        prompt: "« Moro em Nampula » diz-se:",
        options: ["J'habite à Nampula", "Je suis Nampula", "J'ai Nampula"],
        answer: 0,
        explain: "Habiter à + cidade.",
      },
    ],
  },
  {
    slug: "etre-et-avoir",
    module: 2,
    title: "Les verbes être et avoir",
    objective: "Conjugar os dois verbos mais importantes do francês no presente.",
    goals: ["conjugar être", "conjugar avoir", "usar cada um no contexto certo"],
    vocab: [
      { fr: "je suis / j'ai", pt: "eu sou / eu tenho" },
      { fr: "tu es / tu as", pt: "tu és / tu tens" },
      { fr: "il est / il a", pt: "ele é / ele tem" },
      { fr: "nous sommes / nous avons", pt: "nós somos / temos" },
      { fr: "vous êtes / vous avez", pt: "vós sois / tendes (vocês)" },
      { fr: "ils sont / ils ont", pt: "eles são / têm" },
    ],
    explanation: [
      "« Être » = ser/estar. « Avoir » = ter. São irregulares: tens de os memorizar.",
      "Atenção: « ils sont » (são) e « ils ont » (têm) soam parecido. O « s » de « sont » pronuncia-se como [s].",
    ],
    examples: [
      { fr: "Nous sommes en classe de français.", pt: "Estamos na aula de francês." },
      { fr: "Elle a deux frères.", pt: "Ela tem dois irmãos." },
    ],
    exercises: [
      {
        prompt: "Vous ___ professeur ?",
        options: ["êtes", "avez", "sont"],
        answer: 0,
        explain: "Vous êtes = você é.",
      },
      {
        prompt: "Ils ___ un examen demain.",
        options: ["sont", "ont", "as"],
        answer: 1,
        explain: "Ter um exame → avoir: ils ont.",
      },
      {
        prompt: "Tu ___ fatigué ?",
        options: ["es", "as", "est"],
        answer: 0,
        explain: "Tu es (être).",
      },
    ],
  },
  {
    slug: "la-negation",
    module: 2,
    title: "La négation",
    objective: "Fazer frases negativas com ne… pas.",
    goals: ["formar a negação", "usar n' antes de vogal"],
    vocab: [
      { fr: "ne … pas", pt: "não" },
      { fr: "ne … jamais", pt: "nunca" },
      { fr: "ne … plus", pt: "já não" },
    ],
    explanation: [
      "A negação envolve o verbo: « ne » antes e « pas » depois. « Je parle » → « Je ne parle pas ».",
      "Antes de vogal, « ne » vira « n' »: « Je n'habite pas à Tete ».",
    ],
    examples: [
      { fr: "Je ne comprends pas.", pt: "Não compreendo." },
      { fr: "Il n'a pas de voiture.", pt: "Ele não tem carro." },
    ],
    exercises: [
      {
        prompt: "Nega: « Je suis malade. »",
        options: ["Je ne suis pas malade.", "Je pas suis malade.", "Je suis ne pas malade."],
        answer: 0,
        explain: "ne + verbo + pas.",
      },
      {
        prompt: "« Elle ___ aime pas le café. »",
        options: ["ne", "n'", "pas"],
        answer: 1,
        explain: "« aime » começa por vogal → n'.",
      },
    ],
  },
];

export const GRAMMAR_TOPICS: { level: LevelId; title: string; lesson?: string }[] = [
  { level: "A1", title: "Articles (le, la, les, un, une)" },
  { level: "A1", title: "Pronoms sujets" },
  { level: "A1", title: "Être et avoir", lesson: "etre-et-avoir" },
  { level: "A1", title: "Le présent des verbes en -er" },
  { level: "A1", title: "La négation", lesson: "la-negation" },
  { level: "A1", title: "Poser des questions" },
  { level: "A2", title: "Passé composé" },
  { level: "A2", title: "Imparfait" },
  { level: "A2", title: "Futur proche" },
  { level: "A2", title: "Pronoms COD / COI" },
  { level: "B1", title: "Futur simple" },
  { level: "B1", title: "Conditionnel" },
  { level: "B1", title: "Subjonctif" },
  { level: "B1", title: "Discours indirect" },
  { level: "B2", title: "Concordance des temps" },
  { level: "B2", title: "Hypothèses" },
  { level: "C1", title: "Registres de langue" },
  { level: "C2", title: "Nuances et style" },
];

export const VOCAB: { fr: string; pt: string; cat: string; example: string }[] = [
  { fr: "la mère", pt: "a mãe", cat: "Família", example: "Ma mère travaille à Maputo." },
  { fr: "le frère", pt: "o irmão", cat: "Família", example: "J'ai un frère et une sœur." },
  {
    fr: "les grands-parents",
    pt: "os avós",
    cat: "Família",
    example: "Mes grands-parents habitent à Inhambane.",
  },
  { fr: "l'école", pt: "a escola", cat: "Escola", example: "L'école commence à sept heures." },
  { fr: "le cahier", pt: "o caderno", cat: "Escola", example: "J'écris dans mon cahier." },
  {
    fr: "le professeur",
    pt: "o professor",
    cat: "Escola",
    example: "Le professeur explique la leçon.",
  },
  {
    fr: "l'université",
    pt: "a universidade",
    cat: "Universidade",
    example: "Je vais à l'université en chapa.",
  },
  {
    fr: "le cours",
    pt: "a aula / cadeira",
    cat: "Universidade",
    example: "Le cours de français est le lundi.",
  },
  {
    fr: "le riz",
    pt: "o arroz",
    cat: "Alimentação",
    example: "Nous mangeons du riz avec du poisson.",
  },
  {
    fr: "la noix de coco",
    pt: "o coco",
    cat: "Alimentação",
    example: "La matapa est faite avec de la noix de coco.",
  },
  {
    fr: "le marché",
    pt: "o mercado",
    cat: "Cidade",
    example: "Je vais au marché Janet le samedi.",
  },
  { fr: "la plage", pt: "a praia", cat: "Cidade", example: "La plage de Tofo est magnifique." },
  {
    fr: "le bus",
    pt: "o autocarro",
    cat: "Transportes",
    example: "Je prends le bus pour aller en ville.",
  },
  {
    fr: "heureux / heureuse",
    pt: "feliz",
    cat: "Sentimentos",
    example: "Je suis heureuse aujourd'hui.",
  },
];

export const READINGS: {
  slug: string;
  level: LevelId;
  title: string;
  minutes: number;
  text: string[];
  questions: Exercise[];
}[] = [
  {
    slug: "la-journee-de-celia",
    level: "A1",
    title: "La journée de Célia",
    minutes: 3,
    text: [
      "Célia a dix-sept ans. Elle habite à Quelimane avec sa mère et ses deux frères.",
      "Tous les matins, elle se lève à cinq heures et demie. Elle prend le chapa pour aller à l'école secondaire.",
      "Les cours commencent à sept heures. Sa matière préférée est le français, parce qu'elle veut étudier à l'université.",
      "L'après-midi, elle aide sa mère au marché. Le soir, elle fait ses devoirs.",
    ],
    questions: [
      {
        prompt: "Onde mora a Célia?",
        options: ["Maputo", "Quelimane", "Beira"],
        answer: 1,
        explain: "« Elle habite à Quelimane ».",
      },
      {
        prompt: "A que horas começam as aulas?",
        options: ["5h30", "7h00", "à tarde"],
        answer: 1,
        explain: "« Les cours commencent à sept heures ».",
      },
      {
        prompt: "Porque gosta de francês?",
        options: ["Quer estudar na universidade", "A mãe é professora", "Vai viajar"],
        answer: 0,
        explain: "« elle veut étudier à l'université ».",
      },
    ],
  },
];

export const LEVEL_TEST: (Exercise & { skill: string; level: LevelId })[] = [
  {
    skill: "Gramática",
    level: "A1",
    prompt: "Je ___ étudiant.",
    options: ["ai", "suis", "es"],
    answer: 1,
    explain: "être → je suis",
  },
  {
    skill: "Vocabulário",
    level: "A1",
    prompt: "« Le livre » significa:",
    options: ["o livro", "a livraria", "livre"],
    answer: 0,
    explain: "",
  },
  {
    skill: "Gramática",
    level: "A1",
    prompt: "Nous ___ deux cours aujourd'hui.",
    options: ["sommes", "avons", "ont"],
    answer: 1,
    explain: "",
  },
  {
    skill: "Leitura",
    level: "A1",
    prompt: "« Fermé le dimanche » num cartaz quer dizer:",
    options: ["Aberto ao domingo", "Fechado ao domingo", "Só ao domingo"],
    answer: 1,
    explain: "",
  },
  {
    skill: "Gramática",
    level: "A2",
    prompt: "Hier, je ___ au marché.",
    options: ["vais", "suis allé", "irai"],
    answer: 1,
    explain: "passé composé",
  },
  {
    skill: "Vocabulário",
    level: "A2",
    prompt: "Qual palavra NÃO é um meio de transporte?",
    options: ["le train", "l'avion", "le trottoir"],
    answer: 2,
    explain: "",
  },
  {
    skill: "Gramática",
    level: "A2",
    prompt: "Tu vois Marie ? — Oui, je ___ vois.",
    options: ["la", "lui", "le"],
    answer: 0,
    explain: "COD feminino",
  },
  {
    skill: "Leitura",
    level: "B1",
    prompt: "« Bien qu'il pleuve, nous sortirons. » significa:",
    options: ["Como chove, não saímos", "Embora chova, sairemos", "Se chover, sairemos"],
    answer: 1,
    explain: "",
  },
  {
    skill: "Gramática",
    level: "B1",
    prompt: "Si j'avais le temps, je ___ le DELF.",
    options: ["passerai", "passerais", "passe"],
    answer: 1,
    explain: "conditionnel",
  },
  {
    skill: "Gramática",
    level: "B1",
    prompt: "Il faut que tu ___ tes devoirs.",
    options: ["fais", "fasses", "feras"],
    answer: 1,
    explain: "subjonctif",
  },
  {
    skill: "Vocabulário",
    level: "B2",
    prompt: "« Néanmoins » é sinónimo de:",
    options: ["cependant", "donc", "car"],
    answer: 0,
    explain: "",
  },
  {
    skill: "Gramática",
    level: "B2",
    prompt: "Il m'a dit qu'il ___ le lendemain.",
    options: ["viendra", "viendrait", "vient"],
    answer: 1,
    explain: "concordance des temps",
  },
];
