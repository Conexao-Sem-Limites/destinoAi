
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'nome',
    text: 'Qual seu nome completo?',
    description: 'Como podemos te chamar?',
    type: 'text',
    placeholder: 'Digite seu nome aqui...'
  },
  {
    id: 'idade',
    text: 'Qual sua idade?',
    description: 'A idade influencia nas opções de visto e seguro saúde.',
    type: 'number',
    placeholder: 'Ex: 25'
  },
  {
    id: 'email',
    text: 'Qual seu melhor e-mail?',
    description: 'Enviaremos uma cópia do seu relatório detalhado.',
    type: 'email',
    placeholder: 'seuemail@exemplo.com'
  },
  {
    id: 'sexo',
    text: 'Sexo:',
    options: [
      { id: '1', label: 'Masculino', value: 'Masculino', icon: '👨' },
      { id: '2', label: 'Feminino', value: 'Feminino', icon: '👩' },
      { id: '3', label: 'Prefiro não dizer', value: 'Outro', icon: '👤' },
    ],
  },
  {
    id: 'previsao',
    text: 'Quando você pretende embarcar?',
    description: 'Isso ajuda a planejar a documentação a tempo.',
    options: [
      { id: '1', label: 'O mais rápido possível', value: 'Imediato', icon: '⚡' },
      { id: '2', label: 'Próximos 6 meses', value: 'Em 6 meses', icon: '📅' },
      { id: '3', label: 'Em 1 ano', value: 'Em 1 ano', icon: '⏳' },
      { id: '4', label: 'Apenas pesquisando', value: 'Pesquisando', icon: '🔍' },
    ],
  },
  {
    id: 'objetivo',
    text: 'Qual é seu principal objetivo?',
    description: 'Isso nos ajuda a definir o tipo de visto inicial.',
    options: [
      { id: '1', label: 'Estudar', value: 'study', icon: '📚' },
      { id: '2', label: 'Trabalhar', value: 'work', icon: '💼' },
      { id: '3', label: 'Estudar e trabalhar', value: 'study_work', icon: '🎓' },
      { id: '4', label: 'Morar no exterior', value: 'live', icon: '🏡' },
      { id: '5', label: 'Experiência cultural', value: 'culture', icon: '🎨' },
    ],
  },
  {
    id: 'momento',
    text: 'Qual seu momento de vida atual?',
    description: 'A idade e carreira influenciam a facilidade de certos vistos.',
    options: [
      { id: '1', label: 'Estudante (Graduação/Escola)', value: 'student', icon: '🎒' },
      { id: '2', label: 'Jovem Profissional (Início de carreira)', value: 'junior', icon: '🚀' },
      { id: '3', label: 'Profissional Estabelecido / Remoto', value: 'senior', icon: '💻' },
      { id: '4', label: 'Aposentado ou Planejando pausa', value: 'sabbatical', icon: '🌴' },
    ],
  },
  {
    id: 'ingles',
    text: 'Qual seu nível de inglês?',
    description: 'Fundamental para a vida na Irlanda e mercado global.',
    options: [
      { id: '1', label: 'Básico', value: 'basic', icon: '🌱' },
      { id: '2', label: 'Intermediário', value: 'intermediate', icon: '🌿' },
      { id: '3', label: 'Avançado', value: 'advanced', icon: '🌳' },
      { id: '4', label: 'Fluente', value: 'fluent', icon: '✨' },
    ],
  },
  {
    id: 'clima',
    text: 'Como você lida com o clima?',
    options: [
      { id: '1', label: 'Amo sol e calor (Essencial)', value: 'sun', icon: '☀️' },
      { id: '2', label: 'Prefiro clima ameno', value: 'mild', icon: '🌤️' },
      { id: '3', label: 'Não me importo com chuva e frio', value: 'rain', icon: '🌧️' },
    ],
  },
  {
    id: 'tempo',
    text: 'Quanto tempo pretende ficar fora?',
    options: [
      { id: '1', label: 'Até 6 meses', value: 'short', icon: '⏱️' },
      { id: '2', label: '6 a 12 meses', value: 'medium', icon: '📅' },
      { id: '3', label: '1 a 2 anos', value: 'long', icon: '⏳' },
      { id: '4', label: 'Indefinido', value: 'indefinite', icon: '♾️' },
    ],
  },
  {
    id: 'acomodacao',
    text: 'Qual seu estilo de moradia ideal?',
    description: 'Isso impacta drasticamente o seu orçamento.',
    options: [
      { id: '1', label: 'Quarto compartilhado (Econômico)', value: 'shared', icon: '👥' },
      { id: '2', label: 'Quarto privado (Equilíbrio)', value: 'private', icon: '🛌' },
      { id: '3', label: 'Apartamento inteiro (Conforto)', value: 'studio', icon: '🏢' },
    ],
  },
  {
    id: 'orcamento',
    text: 'Orçamento mensal estimado',
    description: 'Valor disponível para gastos mensais de vida.',
    options: [
      { id: '1', label: 'Até R$ 5.000', value: 'low', icon: '🪙' },
      { id: '2', label: 'R$ 5.000 a R$ 8.000', value: 'mid', icon: '💵' },
      { id: '3', label: 'R$ 8.000 a R$ 12.000', value: 'high', icon: '💳' },
      { id: '4', label: 'Acima de R$ 12.000', value: 'premium', icon: '💎' },
    ],
  },
  {
    id: 'perfil',
    text: 'Seu perfil de gastos',
    options: [
      { id: '1', label: 'Econômico (Mochileiro)', value: 'economic', icon: '🥪' },
      { id: '2', label: 'Equilibrado (Conforto médio)', value: 'balanced', icon: '☕' },
      { id: '3', label: 'Confortável (Exigente)', value: 'comfortable', icon: '🍽️' },
    ],
  },
  {
    id: 'idioma',
    text: 'Qual seu idioma de preferência?',
    description: 'Isso impacta diretamente sua adaptação cultural.',
    options: [
      { id: '1', label: 'Inglês (Desafio e imersão)', value: 'english', icon: '🇬🇧' },
      { id: '2', label: 'Português (Facilidade e conforto)', value: 'portuguese', icon: '🇧🇷' },
    ],
  },
  {
    id: 'prioridade',
    text: 'Sua prioridade principal',
    options: [
      { id: '1', label: 'Facilidade de visto', value: 'visa', icon: '📝' },
      { id: '2', label: 'Possibilidade de trabalho', value: 'job', icon: '💰' },
      { id: '3', label: 'Qualidade de vida', value: 'qol', icon: '🍃' },
      { id: '4', label: 'Custo mais baixo', value: 'cost', icon: '📉' },
      { id: '5', label: 'Segurança', value: 'safety', icon: '🛡️' },
    ],
  },
];
