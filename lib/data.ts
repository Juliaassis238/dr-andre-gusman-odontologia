// Dados reais do consultório — fonte única da verdade para todo o site.
// Edite este arquivo para atualizar informações em todas as páginas de uma vez.

export const clinic = {
  doctorName: "Dr. André Gusman",
  fullName: "André Gusman Garcia de Oliveira",
  cro: "168779",
  clinicName: "Dr. André Gusman & Equipe",
  tagline: "Clínico Geral e Especializando em Prótese sobre implante",
  city: "Sorocaba",
  state: "SP",
  address: {
    line1: "R. Prof. Toledo, 264",
    line2: "Centro, Sorocaba - SP",
    zip: "18035-110",
    country: "Brasil",
    full: "R. Prof. Toledo, 264 - Centro, Sorocaba - SP, 18035-110, Brasil",
    mapsShareUrl: "https://maps.app.goo.gl/U2oXU1tum4g5gVXQA",
    mapsEmbedQuery: "R. Prof. Toledo, 264 - Centro, Sorocaba - SP, 18035-110",
  },
  contact: {
    email: "dr.andregusman@gmail.com",
    whatsapp: "+5515991574343",
    whatsappDisplay: "(15) 99157-4343",
    phoneHref: "tel:+5515991574343",
    whatsappHref:
      "https://wa.me/5515991574343?text=Olá, encontrei o site e gostaria de agendar uma avaliação.",
  },
  social: {
    instagram: {
      handle: "@dr.andregusman",
      url: "https://instagram.com/dr.andregusman",
      followers: "1.073 seguidores",
    },
    facebook: {
      handle: "Dr André Gusman e equipe",
      url: "https://facebook.com/",
    },
  },
  hours: {
    weekdays: "Segunda a sexta · 07:00 – 18:30",
    urgency: "Atendimento 24hs",
  },
  about: {
    intro: "Sou cirurgião dentista formado pela Universidade de Sorocaba (UNISO), onde desenvolvi base sólida em odontologia clínica e descobri uma grande afinidade pela área de Prótese Dentária. Foi essa experiência que despertou meu interesse pela implantodontia e pelo propósito de devolver função, conforto e qualidade de vida aos pacientes.",
    expertise: "Buscando oferecer tratamentos cada vez mais completos e atualizados, realizei cursos de Cirurgia Oral Menor e Venopunção aplicada ao I-PRF, uma técnica que utiliza componentes do próprio sangue do paciente para favorecer a cicatrização e contribuir para uma recuperação mais eficiente após procedimentos cirúrgicos e/ou estéticos.",
    current: "Atualmente, estou me especializando em Implantodontia pela Arcus, aprofundando meus conhecimentos para oferecer soluções modernas, seguras e baseadas em evidências científicas.",
    philosophy: "Acredito que um bom tratamento começa muito antes do procedimento. Começa na escuta, no respeito às necessidades de cada paciente e na construção de uma relação de confiança. A odontologia vai muito além da técnica. Por isso, busco unir atualização constante, planejamento cuidadoso e um atendimento verdadeiramente humano."
  }
};

export type Procedure = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image?: string;
  highlights?: string[];
};

export const procedures: Procedure[] = [
  {
    slug: "implantes-dentarios",
    name: "Implantes Dentários",
    short: "Recuperação da função mastigatória e da estética.",
    description: "Reabilitação oral completa para pacientes que perderam um ou mais dentes, devolvendo segurança e autoestima.",
    image: "/images/service-4-protese.png",
    highlights: ["Função mastigatória", "Estética natural", "Segurança ao sorrir"]
  },
  {
    slug: "cirurgia-oral",
    name: "Cirurgia Oral",
    short: "Procedimentos cirúrgicos com precisão e segurança.",
    description: "Especialidade que abrange desde extrações de siso até pequenas cirurgias bucais complexas.",
    image: "/images/service-5-cirurgia.png",
    highlights: ["Extração de siso", "Dentes inclusos", "Cirurgias complexas", "Pequenas cirurgias bucais"]
  },
  {
    slug: "urgencia-odontologica",
    name: "Urgência Odontológica 24h",
    short: "Atendimento imediato para alívio da dor.",
    description: "Plantão preparado para resolver emergências a qualquer hora do dia ou da noite.",
    image: "/images/procedimento-limpeza.jpg",
    highlights: ["Dor intensa", "Tratamento de canal", "Dente quebrado", "Traumas", "Atendimento 24hs"]
  },
  {
    slug: "laserterapia",
    name: "Laserterapia",
    short: "Tecnologia para controle de dor e cicatrização.",
    description: "Uso de laser para diversos tratamentos terapêuticos e auxílio na recuperação pós-operatória.",
    image: "/images/procedimento-clareamento.jpg",
    highlights: ["DTM muscular", "Nevralgia do trigêmeo", "Pós-operatório", "Herpes e aftas", "Controle de dor"]
  },
  {
    slug: "odontologia-preventiva",
    name: "Odontologia Preventiva",
    short: "O melhor tratamento é a prevenção.",
    description: "Cuidados regulares para manter a saúde bucal em dia e evitar problemas futuros.",
    image: "/images/procedimento-limpeza.jpg",
    highlights: ["Limpeza", "Restaurações", "Clareamento", "Bruxismo", "Odontopediatria"]
  },
];

export const cases = [
  { 
    title: "Clareamento dental", 
    detail: "Protocolo supervisionado · Resultados visíveis",
    before: "/images/resultado-clareamento-before.jpg",
    after: "/images/resultado-clareamento-after.jpg"
  },
  { 
    title: "Restauração estética", 
    detail: "Dentística avançada · Naturalidade e função",
    before: "/images/resultado-restauracao-before.jpg",
    after: "/images/resultado-restauracao-after.jpg"
  },
  { 
    title: "Reabilitação com prótese", 
    detail: "Planejamento funcional completo e seguro",
    before: "/images/resultado-protese-before.jpg",
    after: "/images/resultado-protese-after.jpg"
  },
];

export const specializations = [
  {
    title: "Implantes e Próteses",
    description: "Foco na reabilitação oral para devolver função e estética com materiais de alta qualidade."
  },
  {
    title: "Cirurgia Oral Menor",
    description: "Extrações e pequenos procedimentos cirúrgicos realizados com técnicas modernas de cicatrização como I-PRF."
  },
  {
    title: "Urgências 24h",
    description: "Pronto atendimento para casos de dor, trauma ou qualquer emergência odontológica a qualquer hora."
  },
  {
    title: "Laserterapia",
    description: "Tratamento auxiliar para controle de dor, DTM e aceleração da cicatrização tecidual."
  }
];

export const timeline = [
  {
    year: "Formação",
    title: "Graduação em Odontologia (UNISO)",
    description: "Base sólida em odontologia clínica e descoberta da afinidade pela Prótese Dentária."
  },
  {
    year: "Aprimoramento",
    title: "Cirurgia Oral e I-PRF",
    description: "Cursos de Cirurgia Oral Menor e Venopunção aplicada ao I-PRF para melhor cicatrização."
  },
  {
    year: "Especialização",
    title: "Implantodontia (Arcus)",
    description: "Aprofundamento em soluções modernas e seguras para reabilitação oral."
  },
  {
    year: "Hoje",
    title: "Atendimento Humanizado",
    description: "Foco na escuta e construção de confiança para tratamentos clínicos e urgências 24h."
  }
];

export const testimonials = [
  {
    name: "Avaliação Google",
    rating: 5,
    text: "Hoje possuo mais de 200 avaliações 5 estrelas em nossas páginas do Google, refletindo o compromisso com a qualidade e o atendimento humano."
  }
];

export const contentArticles = [
  {
    title: "A importância do I-PRF na cicatrização",
    excerpt: "Entenda como componentes do seu próprio sangue podem ajudar na sua recuperação cirúrgica.",
    category: "Tecnologia"
  },
  {
    title: "Quando procurar uma urgência 24h?",
    excerpt: "Saiba identificar os sinais de que você precisa de um atendimento odontológico imediato.",
    category: "Urgência"
  }
];
