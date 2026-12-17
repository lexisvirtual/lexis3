// Gera as paginas de SEO programatico "Atendimento por Estado"
// (src/content/estados/*.md), seguindo o padrao definido em ceara.md:
// Lexis recebe alunos de todo o Brasil em Sao Carlos (SP) para a Imersao
// presencial (experiencia tipo intercambio, sem sair do pais), com a
// Maestria Online como alternativa pra quem nao pode viajar.
//
// Uso: node scripts/gerar-paginas-estado.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'src', 'content', 'estados');

// uf, nome, prep ("no"/"na"/"em"), regiao, capital, slug
const ESTADOS = [
  { uf: 'AL', nome: 'Alagoas', prep: 'em', regiao: 'Nordeste', capital: 'Maceió', slug: 'alagoas' },
  { uf: 'BA', nome: 'Bahia', prep: 'na', regiao: 'Nordeste', capital: 'Salvador', slug: 'bahia' },
  { uf: 'MA', nome: 'Maranhão', prep: 'no', regiao: 'Nordeste', capital: 'São Luís', slug: 'maranhao' },
  { uf: 'PB', nome: 'Paraíba', prep: 'na', regiao: 'Nordeste', capital: 'João Pessoa', slug: 'paraiba' },
  { uf: 'PE', nome: 'Pernambuco', prep: 'em', regiao: 'Nordeste', capital: 'Recife', slug: 'pernambuco' },
  { uf: 'PI', nome: 'Piauí', prep: 'no', regiao: 'Nordeste', capital: 'Teresina', slug: 'piaui' },
  { uf: 'RN', nome: 'Rio Grande do Norte', prep: 'no', regiao: 'Nordeste', capital: 'Natal', slug: 'rio-grande-do-norte' },
  { uf: 'SE', nome: 'Sergipe', prep: 'em', regiao: 'Nordeste', capital: 'Aracaju', slug: 'sergipe' },
  { uf: 'ES', nome: 'Espírito Santo', prep: 'no', regiao: 'Sudeste', capital: 'Vitória', slug: 'espirito-santo' },
  { uf: 'MG', nome: 'Minas Gerais', prep: 'em', regiao: 'Sudeste', capital: 'Belo Horizonte', slug: 'minas-gerais' },
  { uf: 'RJ', nome: 'Rio de Janeiro', prep: 'no', regiao: 'Sudeste', capital: 'Rio de Janeiro', slug: 'rio-de-janeiro' },
  { uf: 'PR', nome: 'Paraná', prep: 'no', regiao: 'Sul', capital: 'Curitiba', slug: 'parana' },
  { uf: 'RS', nome: 'Rio Grande do Sul', prep: 'no', regiao: 'Sul', capital: 'Porto Alegre', slug: 'rio-grande-do-sul' },
  { uf: 'SC', nome: 'Santa Catarina', prep: 'em', regiao: 'Sul', capital: 'Florianópolis', slug: 'santa-catarina' },
  { uf: 'DF', nome: 'Distrito Federal', prep: 'no', regiao: 'Centro-Oeste', capital: 'Brasília', slug: 'distrito-federal' },
  { uf: 'GO', nome: 'Goiás', prep: 'em', regiao: 'Centro-Oeste', capital: 'Goiânia', slug: 'goias' },
  { uf: 'MS', nome: 'Mato Grosso do Sul', prep: 'no', regiao: 'Centro-Oeste', capital: 'Campo Grande', slug: 'mato-grosso-do-sul' },
  { uf: 'MT', nome: 'Mato Grosso', prep: 'no', regiao: 'Centro-Oeste', capital: 'Cuiabá', slug: 'mato-grosso' },
  { uf: 'AC', nome: 'Acre', prep: 'no', regiao: 'Norte', capital: 'Rio Branco', slug: 'acre' },
  { uf: 'AM', nome: 'Amazonas', prep: 'no', regiao: 'Norte', capital: 'Manaus', slug: 'amazonas' },
  { uf: 'AP', nome: 'Amapá', prep: 'no', regiao: 'Norte', capital: 'Macapá', slug: 'amapa' },
  { uf: 'PA', nome: 'Pará', prep: 'no', regiao: 'Norte', capital: 'Belém', slug: 'para' },
  { uf: 'RO', nome: 'Rondônia', prep: 'em', regiao: 'Norte', capital: 'Porto Velho', slug: 'rondonia' },
  { uf: 'RR', nome: 'Roraima', prep: 'em', regiao: 'Norte', capital: 'Boa Vista', slug: 'roraima' },
  { uf: 'TO', nome: 'Tocantins', prep: 'no', regiao: 'Norte', capital: 'Palmas', slug: 'tocantins' },
  // São Paulo recebe tratamento especial no final deste arquivo (Sao Carlos fica no proprio estado).
];

function escapeFm(value) {
  return value.replace(/"/g, '\\"');
}

// Deriva a preposicao "de" (alunos ___ Ceara) a partir da preposicao locativa
// "no/na/em" (___ Ceara): no->do, na->da, em->de.
function depForm(prep) {
  if (prep === 'no') return 'do';
  if (prep === 'na') return 'da';
  return 'de';
}

function template({ uf, nome, prep, regiao, capital }) {
  const dep = depForm(prep);
  const title = `Curso de Inglês Online ${prep} ${nome} (${uf}): Maestria Lexis Academy`;
  const description = `A Lexis Academy recebe alunos ${dep} ${nome} para a Imersão presencial em São Carlos (SP) — uma experiência parecida com um intercâmbio, sem sair do Brasil — ou para a Maestria, 100% online.`;
  const keywords = `curso de inglês online ${nome.toLowerCase()}, curso de inglês ${capital.toLowerCase()}, intercâmbio nacional de inglês, aula de inglês ao vivo ${uf.toLowerCase()}`;
  const quickAnswer = `A Lexis Academy recebe alunos de todo o Brasil, incluindo ${dep} ${nome}, em São Carlos (SP), para a Imersão presencial — uma experiência pensada para ser parecida com um intercâmbio, mas sem sair do país. Quem não puder viajar tem a opção de estudar 100% online pela Maestria, com o mesmo método.`;

  const faq = [
    { q: `A Lexis só atende quem já mora em São Carlos?`, a: `Não. A maioria dos alunos da Imersão presencial vem de fora de São Carlos, de todas as regiões do Brasil, incluindo ${nome}. A escola já está acostumada a receber e orientar quem vem de outro estado.` },
    { q: `Preciso ir até São Carlos para estudar com a Lexis morando ${prep} ${nome}?`, a: `Não é obrigatório. Quem pode viajar faz a Imersão presencial, pensada como uma experiência parecida com um intercâmbio dentro do Brasil. Quem prefere não se deslocar pode estudar 100% online pela Maestria, com o mesmo método.` },
    { q: `Por que a Imersão é comparada a um intercâmbio?`, a: `Porque concentra a mesma lógica de um intercâmbio — imersão total, foco em conversação, saída da rotina — mas em 14 dias, em território nacional, sem os custos e a burocracia de viajar para outro país.` },
    { q: `O fuso horário ${dep} ${nome} atrapalha os horários das turmas online?`, a: `Não. Os horários da Maestria são definidos considerando alunos de todo o Brasil, e normalmente há mais de uma opção de turma por semana.` },
  ];
  const faqJson = JSON.stringify(faq);

  const body = `# ${title}

## Alunos de todo o Brasil em São Carlos (SP)

A Lexis Academy recebe alunos de todo o Brasil — incluindo ${dep} ${nome} — em São Carlos (SP) para a Imersão presencial. A proposta é uma experiência parecida com um intercâmbio: sair da rotina, se cercar de inglês em tempo integral, treinar conversação o dia todo. A vantagem é não precisar sair do país para isso — nem da burocracia, nem do custo de um intercâmbio internacional.

## Quem vem de fora já é a maioria

Quem mora em ${capital} ou em qualquer outra cidade ${dep} ${nome} não é exceção na Imersão: a maior parte dos alunos vem de fora de São Carlos. A escola já tem rotina de receber e orientar quem viaja de outro estado, incluindo indicações de hospedagem próxima.

## Quem não quiser viajar: Maestria 100% online

Para quem não pode se deslocar até São Carlos, a **Maestria** é o caminho — turmas ao vivo com horários fixos semanais, com o mesmo método e os mesmos professores da Imersão, sem sair de casa. A interação é direta com o professor e a turma, mantendo o foco em prática de fala real, não em memorizar regras.

## Dois caminhos, o mesmo método

A diferença entre Imersão e Maestria não é de qualidade, é de formato: a Imersão concentra a experiência em 14 dias de imersão total em São Carlos; a Maestria distribui o mesmo método em turmas semanais, para quem prefere evoluir sem se afastar da rotina. Quem mora ${prep} ${nome} pode escolher com base na própria disponibilidade para viajar — não em limitação de acesso.

Esse método é o **3F**, usado nos dois formatos: **Phrase** (aprende a estrutura certa), **Fluidity** (repete até sair sem esforço consciente) e **Function** (aplica numa missão real de fala). Muda o formato — presencial concentrado ou online semanal —, mas não muda a lógica do treino.

## Garantia vale para os dois formatos

O suporte, o acompanhamento de progresso e a garantia vitalícia da Lexis valem igualmente para quem faz a Imersão presencial e para quem estuda pela Maestria Online, esteja você em ${capital}, no interior ${dep} ${nome}, ou em qualquer outro estado.
`;

  const frontmatter = `---
title: "${escapeFm(title)}"
date: "2026-12-17"
category: "Atendimento por Estado"
region: "${regiao}"
uf: "${uf}"
description: "${escapeFm(description)}"
keywords: "${escapeFm(keywords)}"
author: "Lexis Academy"
publisher: "Lexis English Academy"
mainEntityOfPage: "https://lexis.academy/curso-de-ingles-online/${slugify(nome)}"
quickAnswer: "${escapeFm(quickAnswer)}"
ctaCourse: "Imersão Presencial"
faq: ${faqJson}
---

`;

  return frontmatter + body;
}

function slugify(nome) {
  return nome
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

for (const estado of ESTADOS) {
  const filePath = path.join(OUT_DIR, `${estado.slug}.md`);
  fs.writeFileSync(filePath, template(estado), 'utf8');
  console.log(`gerado: ${filePath}`);
}

console.log(`\n${ESTADOS.length} páginas de estado geradas em ${OUT_DIR}`);
console.log('Nota: São Paulo (SP) nao foi incluido aqui - Sao Carlos fica no proprio estado, precisa de conteudo proprio.');
