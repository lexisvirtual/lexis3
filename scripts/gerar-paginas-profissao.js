// Gera as paginas de SEO programatico "Ingles para Profissionais"
// (src/content/profissoes/*.md), seguindo o padrao definido em executivos.md:
// treino em ingles de uso geral (nao vocabulario tecnico), metodo 3F
// explicado, Imersao posicionada como experiencia tipo intercambio sem
// sair do pais, com a Maestria Online como alternativa.
//
// Uso: node scripts/gerar-paginas-profissao.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'src', 'content', 'profissoes');

const PROFISSOES = [
  {
    slug: 'advogados',
    rotulo: 'Advogados',
    cenario: 'defender uma tese em inglês numa due diligence internacional, revisar um contrato em inglês sem perder uma cláusula, ou se posicionar numa call com um cliente ou escritório estrangeiro',
    gatilho: 'Um advogado já lê inglês jurídico sem dificuldade — o problema aparece quando precisa responder ao vivo, numa reunião, sem tempo para consultar um dicionário.',
    faqExtra: { q: 'O curso ensina inglês jurídico?', a: 'Não é esse o foco. Você já domina os termos técnicos da sua área — o treino é de inglês de uso geral aplicado a situações de alta pressão: argumentar, responder perguntas difíceis, se posicionar numa negociação, o que vale tanto numa reunião jurídica quanto em qualquer outra situação profissional.' },
    keywords: 'inglês para advogados, curso de inglês jurídico, inglês para advocacia',
  },
  {
    slug: 'medicos',
    rotulo: 'Médicos',
    cenario: 'apresentar um caso num congresso internacional, discutir um artigo científico com colegas estrangeiros, ou atender um paciente que não fala português',
    gatilho: 'Um médico já domina a terminologia técnica da medicina — inclusive boa parte dela já vem do inglês. O que falta é conversar com naturalidade sobre esse conhecimento, sem travar.',
    faqExtra: { q: 'O curso é voltado pra terminologia médica?', a: 'Não. A terminologia você já usa no dia a dia. O treino é em inglês de uso geral, aplicado a situações reais de alta pressão — apresentar, discutir, responder perguntas — que é onde a maioria dos médicos trava, não no vocabulário técnico.' },
    keywords: 'inglês para médicos, curso de inglês para medicina, inglês para área da saúde',
  },
  {
    slug: 'engenheiros',
    rotulo: 'Engenheiros',
    cenario: 'apresentar um projeto para um cliente internacional, participar de uma reunião técnica com uma equipe multinacional, ou escrever um relatório que depois precisa defender ao vivo',
    gatilho: 'Engenheiros costumam ler e escrever inglês técnico sem problema — a barreira aparece na hora de falar, numa reunião ou apresentação em tempo real.',
    faqExtra: { q: 'O treino é focado em inglês técnico de engenharia?', a: 'Não. Você já domina os termos técnicos da sua área. O treino é em inglês de uso geral, voltado a situações de alta pressão (apresentar, argumentar, responder sob pressão) — é aí que mora a dificuldade, não no vocabulário técnico.' },
    keywords: 'inglês para engenheiros, curso de inglês para engenharia, inglês técnico corporativo',
  },
  {
    slug: 'profissionais-de-ti',
    rotulo: 'Profissionais de TI',
    cenario: 'participar de um daily em inglês com um time distribuído, explicar uma decisão técnica para um stakeholder americano, ou se dar bem numa entrevista para uma vaga remota internacional',
    gatilho: 'Quem trabalha com tecnologia já lida com inglês escrito o tempo todo (documentação, código, Slack) — o gargalo é a fala em tempo real, numa call ao vivo.',
    faqExtra: { q: 'O curso é focado em vocabulário de programação?', a: 'Não. Você já domina os termos técnicos da sua área (boa parte já em inglês). O treino é em inglês de uso geral, aplicado a situações reais de alta pressão: participar de uma call, explicar uma decisão, responder perguntas ao vivo — é aí que mora a dificuldade.' },
    keywords: 'inglês para TI, inglês para desenvolvedores, curso de inglês para programadores, inglês para tech',
  },
  {
    slug: 'comercio-exterior',
    rotulo: 'Comércio Exterior',
    cenario: 'negociar um frete com um fornecedor estrangeiro, fechar uma cotação por telefone, ou representar a empresa numa feira internacional',
    gatilho: 'Quem trabalha com importação e exportação já conhece os termos do setor — Incoterms, documentação, logística. O que falta é fluência para negociar isso ao vivo, sob pressão de prazo.',
    faqExtra: { q: 'O curso ensina os termos técnicos de comércio exterior?', a: 'Não é esse o foco — você já domina o vocabulário do setor. O treino é em inglês de uso geral, aplicado a negociações e situações de alta pressão em tempo real, que é onde mora o gargalo de quem trabalha com comércio exterior.' },
    keywords: 'inglês para comércio exterior, inglês para importação e exportação, curso de inglês para logística internacional',
  },
  {
    slug: 'aviacao-comissarios',
    rotulo: 'Aviação e Comissários de Bordo',
    cenario: 'se comunicar com um passageiro estrangeiro numa emergência, seguir um briefing técnico em inglês, ou passar numa entrevista para uma companhia internacional',
    gatilho: 'Profissionais de aviação já convivem com inglês técnico todos os dias (fraseologia, procedimentos). A exigência real é fluência sob pressão, em situações imprevisíveis.',
    faqExtra: { q: 'O curso substitui o inglês técnico de aviação exigido pela ANAC?', a: 'Não — o treino da Lexis é inglês de uso geral, não certificação técnica regulatória. O objetivo é dar fluência e confiança para conversar e reagir em tempo real, o que complementa (não substitui) a formação técnica específica da carreira.' },
    keywords: 'inglês para aviação, inglês para comissários de bordo, curso de inglês para aeroviários',
  },
  {
    slug: 'representantes-comerciais',
    rotulo: 'Representantes Comerciais e Vendas B2B',
    cenario: 'fechar uma venda com um cliente internacional, responder objeções numa reunião ao vivo, ou se apresentar com confiança numa feira de negócios',
    gatilho: 'Quem vive de vendas já sabe negociar em português — o inglês precisa carregar a mesma confiança, não travar bem no meio de uma objeção.',
    faqExtra: { q: 'O curso ensina técnicas de vendas em inglês?', a: 'O foco não é técnica de vendas — isso você já domina. É treinar a fluência para aplicar o que você já sabe negociar, numa conversa real em inglês, sob a mesma pressão de uma negociação de verdade.' },
    keywords: 'inglês para vendas, inglês para representante comercial, curso de inglês para negócios B2B',
  },
  {
    slug: 'empresarios',
    rotulo: 'Empresários e Donos de Negócio',
    cenario: 'negociar com um fornecedor ou investidor estrangeiro, participar de uma rodada de investimento em inglês, ou expandir o negócio para outro país',
    gatilho: 'Quem toca o próprio negócio já decide e negocia todos os dias em português — o inglês precisa seguir no mesmo nível de autoridade, sem depender de tradutor.',
    faqExtra: { q: 'Dá pra encaixar o treino numa rotina de empresário?', a: 'Sim. A Imersão concentra 120h em 14 dias, ideal pra quem consegue reservar um período curto e concentrado; a Maestria Online tem turmas ao vivo semanais, pra quem prefere evoluir sem se afastar do negócio.' },
    keywords: 'inglês para empresários, curso de inglês para negócios, inglês para donos de empresa',
  },
  {
    slug: 'area-financeira',
    rotulo: 'Área Financeira e Bancários',
    cenario: 'apresentar resultados para um board internacional, participar de uma call com investidores estrangeiros, ou negociar uma linha de crédito em inglês',
    gatilho: 'Quem trabalha com finanças já lida com relatórios e planilhas em inglês — o desafio é defender esses números ao vivo, numa conversa sob pressão.',
    faqExtra: { q: 'O curso é voltado a vocabulário financeiro?', a: 'Não — esse vocabulário você já domina. O treino é em inglês de uso geral, aplicado a apresentações e negociações de alta pressão, que é onde está o gargalo real.' },
    keywords: 'inglês para área financeira, inglês para bancários, curso de inglês para finanças corporativas',
  },
  {
    slug: 'recursos-humanos',
    rotulo: 'Recursos Humanos',
    cenario: 'conduzir uma entrevista em inglês com um candidato, apresentar uma política de RH pra matriz estrangeira, ou mediar um conflito entre equipes multinacionais',
    gatilho: 'Profissionais de RH já lidam com processos e políticas em inglês no dia a dia corporativo — falta confiança pra conduzir essas conversas ao vivo, sem travar.',
    faqExtra: { q: 'O treino ajuda a conduzir entrevistas em inglês?', a: 'Sim. Simulações de conversas reais — como entrevistas e mediações — fazem parte do treino, com foco em fluência e clareza sob pressão, não em decorar script.' },
    keywords: 'inglês para RH, inglês para recursos humanos, curso de inglês para recrutamento',
  },
  {
    slug: 'marketing',
    rotulo: 'Marketing',
    cenario: 'apresentar uma campanha pra um cliente ou matriz internacional, participar de um briefing criativo em inglês, ou negociar com uma agência estrangeira',
    gatilho: 'Quem trabalha com marketing já consome conteúdo em inglês o tempo todo — o gargalo aparece na hora de defender uma ideia ao vivo, numa apresentação.',
    faqExtra: { q: 'O curso ensina termos de marketing em inglês?', a: 'Não é esse o foco — você já convive com esses termos no dia a dia. O treino é em inglês de uso geral, voltado a apresentar e defender ideias sob pressão, que é o desafio real.' },
    keywords: 'inglês para marketing, curso de inglês para publicidade, inglês para apresentações corporativas',
  },
  {
    slug: 'turismo-e-hotelaria',
    rotulo: 'Turismo e Hotelaria',
    cenario: 'atender um hóspede estrangeiro numa situação inesperada, conduzir um check-in em inglês sem travar, ou vender um pacote turístico por telefone',
    gatilho: 'Quem trabalha com turismo e hotelaria precisa de inglês pra conversar de verdade, em tempo real, muitas vezes sem poder parar pra pensar na resposta.',
    faqExtra: { q: 'O curso ensina vocabulário de hotelaria?', a: 'O foco é treinar conversação real sob pressão — atendimento, resolução de problemas, vendas — aplicando o inglês de uso geral às situações do dia a dia do setor.' },
    keywords: 'inglês para turismo, inglês para hotelaria, curso de inglês para atendimento ao turista',
  },
  {
    slug: 'enfermeiros-e-saude',
    rotulo: 'Enfermeiros e Área da Saúde',
    cenario: 'atender um paciente estrangeiro numa emergência, seguir um protocolo internacional em inglês, ou se candidatar a uma vaga no exterior',
    gatilho: 'Profissionais da saúde já conhecem a terminologia técnica — o que falta é conversar com segurança numa situação real, muitas vezes sob pressão de tempo.',
    faqExtra: { q: 'O curso é focado em terminologia da saúde?', a: 'Não — essa terminologia você já domina. O treino é em inglês de uso geral, voltado a situações de comunicação real sob pressão, inclusive em emergências.' },
    keywords: 'inglês para enfermeiros, inglês para área da saúde, curso de inglês para profissionais de saúde',
  },
  {
    slug: 'estudantes-universitarios',
    rotulo: 'Estudantes Universitários',
    cenario: 'se preparar pra um intercâmbio, apresentar um trabalho em inglês na faculdade, ou se candidatar a uma vaga de estágio em empresa multinacional',
    gatilho: 'Muitos universitários estudaram inglês por anos na escola, mas travam na hora de falar de verdade — numa apresentação, numa entrevista, numa conversa real.',
    faqExtra: { q: 'A Imersão substitui um intercâmbio de verdade?', a: 'Não substitui a vivência cultural de um intercâmbio, mas entrega o ganho de fluência que a maioria busca nele — imersão total, foco em conversação — sem o custo e a burocracia de ir pra outro país, em 14 dias.' },
    keywords: 'inglês para universitários, curso de inglês para estudantes, inglês antes do intercâmbio',
  },
  {
    slug: 'professores',
    rotulo: 'Professores',
    cenario: 'participar de um congresso acadêmico internacional, ministrar uma aula ou palestra em inglês, ou se candidatar a um programa de intercâmbio docente',
    gatilho: 'Professores costumam ler e escrever bem em inglês acadêmico — a barreira aparece na fala ao vivo, numa apresentação ou debate.',
    faqExtra: { q: 'O curso é focado em inglês acadêmico?', a: 'Não — esse vocabulário você já domina. O treino é em inglês de uso geral, aplicado a apresentações e debates ao vivo, que é onde está o gargalo real da maioria dos professores.' },
    keywords: 'inglês para professores, curso de inglês para docentes, inglês acadêmico falado',
  },
  {
    slug: 'arquitetos',
    rotulo: 'Arquitetos',
    cenario: 'apresentar um projeto pra um cliente estrangeiro, negociar com um fornecedor internacional, ou participar de uma premiação ou evento internacional de arquitetura',
    gatilho: 'Arquitetos já lidam com referências e termos técnicos em inglês o tempo todo — falta fluência pra defender um projeto ao vivo, numa apresentação real.',
    faqExtra: { q: 'O curso ensina vocabulário técnico de arquitetura?', a: 'Não é esse o foco — você já domina os termos da sua área. O treino é em inglês de uso geral, voltado a apresentar e defender ideias sob pressão.' },
    keywords: 'inglês para arquitetos, curso de inglês para arquitetura, inglês para apresentação de projetos',
  },
  {
    slug: 'contadores',
    rotulo: 'Contadores',
    cenario: 'apresentar um relatório pra uma matriz estrangeira, participar de uma auditoria internacional, ou responder perguntas de um investidor sobre as contas da empresa',
    gatilho: 'Contadores já leem e produzem relatórios em inglês — o gargalo é defender esses números ao vivo, numa reunião ou call.',
    faqExtra: { q: 'O curso é focado em inglês contábil?', a: 'Não — esse vocabulário você já domina. O treino é em inglês de uso geral, aplicado a apresentações e reuniões de alta pressão, que é onde está a dificuldade real.' },
    keywords: 'inglês para contadores, curso de inglês para contabilidade, inglês para auditoria',
  },
  {
    slug: 'jornalistas',
    rotulo: 'Jornalistas',
    cenario: 'entrevistar uma fonte estrangeira ao vivo, cobrir um evento internacional, ou ler e traduzir uma matéria sob prazo apertado',
    gatilho: 'Jornalistas já leem inglês fluentemente pra apurar informação — o desafio aparece na entrevista ao vivo, sem tempo pra pensar na pergunta certa.',
    faqExtra: { q: 'O curso ajuda a conduzir entrevistas em inglês?', a: 'Sim. O treino foca em conversação real sob pressão de tempo — exatamente o cenário de uma entrevista ao vivo ou cobertura de última hora.' },
    keywords: 'inglês para jornalistas, curso de inglês para jornalismo, inglês para entrevistas',
  },
  {
    slug: 'pesquisadores-e-academicos',
    rotulo: 'Pesquisadores e Acadêmicos',
    cenario: 'apresentar um paper num congresso internacional, discutir uma pesquisa com colegas estrangeiros, ou responder perguntas numa banca em inglês',
    gatilho: 'Pesquisadores já escrevem e leem inglês acadêmico com fluência — o gargalo é a defesa ao vivo, numa apresentação ou numa banca.',
    faqExtra: { q: 'O curso é focado em inglês acadêmico-científico?', a: 'Não — esse vocabulário você já domina na escrita. O treino é em inglês de uso geral, voltado a apresentar e defender ideias ao vivo, sob pressão de perguntas em tempo real.' },
    keywords: 'inglês para pesquisadores, curso de inglês para acadêmicos, inglês para apresentação de artigos científicos',
  },
  {
    slug: 'agronegocio',
    rotulo: 'Agronegócio',
    cenario: 'negociar uma exportação com um comprador estrangeiro, participar de uma feira internacional do setor, ou fechar uma parceria com um fornecedor de fora',
    gatilho: 'Quem trabalha com agronegócio já lida com termos técnicos e comerciais do setor — falta fluência pra negociar isso ao vivo, numa reunião ou feira.',
    faqExtra: { q: 'O curso ensina os termos técnicos do agronegócio?', a: 'Não é esse o foco — você já domina o vocabulário do setor. O treino é em inglês de uso geral, aplicado a negociações reais sob pressão, que é onde está o gargalo.' },
    keywords: 'inglês para agronegócio, curso de inglês para agro, inglês para exportação agrícola',
  },
];

function escapeFm(value) {
  return value.replace(/"/g, '\\"');
}

// Forma plural "pessoas", usada como sujeito/objeto em frases (evita
// derivar de forma fragil a partir do rotulo, que pode ser um rotulo de
// setor/departamento, nao uma profissao no plural).
const PESSOAS = {
  'advogados': 'advogados',
  'medicos': 'médicos',
  'engenheiros': 'engenheiros',
  'profissionais-de-ti': 'profissionais de TI',
  'comercio-exterior': 'profissionais de comércio exterior',
  'aviacao-comissarios': 'comissários de bordo e profissionais de aviação',
  'representantes-comerciais': 'representantes comerciais',
  'empresarios': 'empresários e donos de negócio',
  'area-financeira': 'profissionais da área financeira',
  'recursos-humanos': 'profissionais de RH',
  'marketing': 'profissionais de marketing',
  'turismo-e-hotelaria': 'profissionais de turismo e hotelaria',
  'enfermeiros-e-saude': 'enfermeiros e profissionais da área da saúde',
  'estudantes-universitarios': 'estudantes universitários',
  'professores': 'professores',
  'arquitetos': 'arquitetos',
  'contadores': 'contadores',
  'jornalistas': 'jornalistas',
  'pesquisadores-e-academicos': 'pesquisadores e acadêmicos',
  'agronegocio': 'profissionais do agronegócio',
};

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function template({ slug, rotulo, cenario, gatilho, faqExtra, keywords }) {
  const pessoas = PESSOAS[slug];
  const title = `Inglês para ${rotulo}: Como Treinar Conversação Real em Inglês`;
  const description = `Curso de inglês para ${pessoas} focado em conversação real sob pressão. Conheça o método 3F da Lexis Academy para profissionais de alta performance.`;
  const quickAnswer = `${gatilho} A Lexis Academy usa o método 3F para levar ${pessoas} à fluência ativa em semanas, não anos, através da Imersão presencial de 120h em São Carlos ou da Maestria Online ao vivo.`;

  const faq = [
    { q: 'Preciso já ter um inglês intermediário para começar?', a: 'Não necessariamente. Fazemos uma avaliação de nível antes de montar a turma, e o método se adapta ao seu ponto de partida — o foco é sempre na prática de situações reais da sua profissão.' },
    faqExtra,
    { q: 'Dá para conciliar com a rotina de trabalho?', a: 'Sim. A Imersão concentra 120h em 14 dias (ideal para quem consegue se afastar por duas semanas), e a Maestria Online tem turmas ao vivo em horários fixos semanais, para quem prefere formato contínuo.' },
    { q: 'O treinamento cobre apresentações e situações de alta pressão?', a: 'Sim, simulações de situações de alta pressão específicas da sua área fazem parte do treino, com feedback direto sobre fluência, clareza e presença.' },
  ];
  const faqJson = JSON.stringify(faq);

  const body = `# ${title}

## Por que esse treino é diferente para ${pessoas}

${capitalize(pessoas)} precisam de inglês nas situações mais exigentes da profissão: ${cenario}. O inglês usado nessas situações continua sendo de uso geral — não é um vocabulário técnico à parte —, mas exige fluência sob pressão, não gramática decorada. A maioria dos cursos tradicionais treina regra; a Lexis treina a situação real.

## Não é sobre vocabulário técnico, é sobre conversar

${gatilho} O problema nunca foi o vocabulário: é colocar esse conhecimento numa conversa real, em tempo real, sem travar. Por isso o treino é de **inglês de uso geral**, aplicado às situações em que você precisa dele.

## O método 3F aplicado à sua rotina

O 3F é a metodologia da Lexis e funciona em três fases por bloco de treino: **Phrase** (aprende a estrutura certa para a situação), **Fluidity** (repete até sair sem esforço consciente, sem precisar traduzir na cabeça) e **Function** (aplica numa missão real de fala, não num exercício isolado). Cada sessão treina um recorte específico das situações mais exigentes da sua profissão, para que a prática de fala aconteça exatamente no contexto em que você vai usar o idioma no dia a dia.

## Imersão ou Maestria: qual formato escolher

A **Imersão presencial** (120h em 14 dias, em São Carlos) recebe profissionais de todo o Brasil, não só da região — a proposta é uma experiência parecida com um intercâmbio, mas sem sair do país: imersão total em inglês, foco em conversação, sem a burocracia e o custo de ir para o exterior. É indicada para quem consegue se afastar da rotina por um período concentrado e quer um salto rápido antes de um evento específico. Para quem não pode viajar, a **Maestria Online** aplica o mesmo método em turmas ao vivo semanais, direto de onde você estiver.

## Transferir pra o inglês a autoridade que você já tem

Se a sua rotina profissional já exige presença e segurança em português, o treinamento foca em transferir essa mesma presença para o inglês — não em começar do zero. O objetivo final não é "falar inglês", é fazer o seu trabalho em inglês com a mesma autoridade que você já tem na sua língua.
`;

  const frontmatter = `---
title: "${escapeFm(title)}"
date: "2026-12-17"
category: "Inglês para Profissionais"
description: "${escapeFm(description)}"
keywords: "${escapeFm(keywords)}"
author: "Lexis Academy"
publisher: "Lexis English Academy"
mainEntityOfPage: "https://lexis.academy/ingles-para/${slug}"
quickAnswer: "${escapeFm(quickAnswer)}"
ctaCourse: "Imersão Presencial"
faq: ${faqJson}
---

`;

  return frontmatter + body;
}

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

for (const profissao of PROFISSOES) {
  const filePath = path.join(OUT_DIR, `${profissao.slug}.md`);
  fs.writeFileSync(filePath, template(profissao), 'utf8');
  console.log(`gerado: ${filePath}`);
}

console.log(`\n${PROFISSOES.length} páginas de profissão geradas em ${OUT_DIR}`);
