
import { UserAnswers, Recommendation, CityDetail } from '../types';

export const calculateRecommendation = (answers: UserAnswers): Recommendation => {
  let scoreIE = 0;
  let scorePT = 0;

  // Objective mapping
  if (answers.objetivo === 'study_work' || answers.objetivo === 'work') scoreIE += 3;
  if (answers.objetivo === 'live' || answers.objetivo === 'culture') scorePT += 3;

  // Life stage mapping
  if (answers.momento === 'student' || answers.momento === 'junior') scoreIE += 2;
  if (answers.momento === 'senior' || answers.momento === 'sabbatical') scorePT += 2;

  // Language skills mapping
  if (['advanced', 'fluent'].includes(answers.ingles)) scoreIE += 2;
  if (['basic', 'intermediate'].includes(answers.ingles)) scorePT += 1;

  // Language preference mapping (High weight)
  if (answers.idioma === 'english') scoreIE += 5;
  if (answers.idioma === 'portuguese') scorePT += 5;

  // Climate mapping
  if (answers.clima === 'sun') scorePT += 4;
  if (answers.clima === 'mild') scorePT += 1;
  if (answers.clima === 'rain') scoreIE += 3;

  // Budget mapping
  if (['high', 'premium'].includes(answers.orcamento)) scoreIE += 2;
  if (['low', 'mid'].includes(answers.orcamento)) scorePT += 2;

  // Priority mapping
  if (answers.prioridade === 'job' || answers.prioridade === 'safety') scoreIE += 2;
  if (answers.prioridade === 'visa' || answers.prioridade === 'cost') scorePT += 2;
  if (answers.prioridade === 'qol') { scoreIE += 1; scorePT += 1; }

  // Result Mapping
  const isHybrid = Math.abs(scoreIE - scorePT) <= 1;
  const isIreland = scoreIE > scorePT;

  const country = isHybrid ? 'Irlanda & Portugal' : (isIreland ? 'Irlanda' : 'Portugal');
  const flag = isHybrid ? '🇪🇺' : (isIreland ? '🇮🇪' : '🇵🇹');

  // Visto Logic
  let visto = 'Visto de Estudante';
  let vistoExplanation = 'Baseado no seu objetivo de estudo e tempo de permanência padrão.';
  
  if (answers.momento === 'senior' && answers.objetivo === 'live') {
    visto = 'Digital Nomad / D8';
    vistoExplanation = 'Ideal para profissionais remotos experientes que desejam residir na Europa mantendo rendimentos externos.';
  } else if (answers.momento === 'sabbatical' && !isIreland) {
    visto = 'Visto de Renda Própria / D7';
    vistoExplanation = 'Recomendado para quem possui rendimentos passivos e busca qualidade de vida em Portugal.';
  } else if (answers.objetivo === 'study_work') {
    visto = 'Estudo + Trabalho (Stamp 2)';
    vistoExplanation = 'Permite que você estude e trabalhe legalmente até 20h semanais durante o período letivo na Irlanda.';
  } else if (answers.tempo === 'long' || answers.tempo === 'indefinite') {
    visto = 'Visto de Longa Duração';
    vistoExplanation = 'Indicado para planos de imigração definitiva ou permanência superior a 1 ano.';
  }

  // City Logic
  let cidades: CityDetail[] = [];
  if (isIreland || isHybrid) {
    if (answers.perfil === 'economic' || answers.acomodacao === 'shared') {
      cidades.push({ name: 'Limerick', icon: '🏰' }, { name: 'Cork', icon: '🚢' });
    } else {
      cidades.push({ name: 'Dublin', icon: '☘️' }, { name: 'Galway', icon: '🎻' });
    }
  } 
  
  if (!isIreland || isHybrid) {
    if (answers.perfil === 'economic' || answers.acomodacao === 'shared') {
      cidades.push({ name: 'Braga', icon: '⛪' }, { name: 'Porto', icon: '🍷' });
    } else {
      cidades.push({ name: 'Lisboa', icon: '🚋' }, { name: 'Cascais', icon: '🏖️' });
    }
  }

  // Cost Logic influenced by accommodation
  let min = 0, max = 0;
  const currency = '€';
  const brlRate = 6.2; // Updated exchange rate
  let custoExplanation = '';

  const inclusionText = 'Inclui acomodação, alimentação, contas fixas e transporte local.';

  if (isIreland) {
    if (answers.acomodacao === 'shared') { 
      min = 1200; max = 1600; 
      custoExplanation = `Estimativa para moradia compartilhada na Irlanda. ${inclusionText}`; 
    }
    else if (answers.acomodacao === 'private') { 
      min = 1800; max = 2300; 
      custoExplanation = `Custo médio para quarto privado em cidades principais. ${inclusionText}`; 
    }
    else { 
      min = 2400; max = 3500; 
      custoExplanation = `Perfil premium com apartamento inteiro/estúdio. ${inclusionText} Considera lazer extra.`; 
    }
  } else {
    if (answers.acomodacao === 'shared') { 
      min = 800; max = 1100; 
      custoExplanation = `Custo otimizado para aluguel compartilhado em Portugal. ${inclusionText}`; 
    }
    else if (answers.acomodacao === 'private') { 
      min = 1200; max = 1800; 
      custoExplanation = `Equilíbrio para quarto privado em Lisboa ou Porto. ${inclusionText}`; 
    }
    else { 
      min = 2000; max = 2800; 
      custoExplanation = `Vida confortável com moradia privativa. ${inclusionText} Inclui margem para lazer frequente.`; 
    }
  }

  const custo = `${currency}${min} - ${currency}${max} (Aprox. R$ ${(min*brlRate/1000).toFixed(1)}k - R$ ${(max*brlRate/1000).toFixed(1)}k)`;

  // Summary Logic Helpers
  const getObjectiveText = (obj: string) => {
    switch (obj) {
      case 'study': return 'focar nos seus estudos';
      case 'work': return 'alavancar sua carreira';
      case 'study_work': return 'conciliar estudo e trabalho';
      case 'live': return 'mudar seu estilo de vida';
      case 'culture': return 'mergulhar em uma nova cultura';
      default: return 'alcançar seus objetivos';
    }
  };

  const getMomentoText = (mom: string) => {
    switch (mom) {
      case 'student': return 'como estudante';
      case 'junior': return 'como jovem profissional';
      case 'senior': return 'com sua experiência profissional';
      case 'sabbatical': return 'nesta fase de transição';
      default: return 'neste momento da vida';
    }
  };

  const getPriorityText = (prio: string) => {
    switch (prio) {
      case 'visa': return 'valorizando a facilidade burocrática';
      case 'job': return 'focando na alta empregabilidade';
      case 'qol': return 'priorizando sua qualidade de vida';
      case 'cost': return 'buscando o melhor custo-benefício';
      case 'safety': return 'colocando a segurança em primeiro lugar';
      default: return 'seguindo suas prioridades';
    }
  };

  const getClimateDetail = (clima: string) => {
    if (clima === 'sun') return 'aproveitando os dias ensolarados que você tanto valoriza';
    if (clima === 'mild') return 'curtindo as temperaturas agradáveis da região';
    if (clima === 'rain') return 'em um ambiente fresco e característico';
    return '';
  };

  const getProfileDetail = (perfil: string) => {
    if (perfil === 'economic') return 'mantendo um estilo de vida inteligente e econômico';
    if (perfil === 'balanced') return 'com um equilíbrio ideal entre conforto e investimento';
    if (perfil === 'comfortable') return 'com todo o conforto e exclusividade que você merece';
    return '';
  };

  // Enhanced Summary Generation
  let summary = '';
  const objective = getObjectiveText(answers.objetivo);
  const momento = getMomentoText(answers.momento);
  const priority = getPriorityText(answers.prioridade);
  const climate = getClimateDetail(answers.clima);
  const profile = getProfileDetail(answers.perfil);

  if (isIreland && !isHybrid) {
    const langDetail = answers.idioma === 'english' 
      ? 'seu desejo por imersão total no Inglês' 
      : 'a busca por um ambiente multicultural vibrante';
    
    summary = `Para você, que deseja ${objective} e está ${momento}, a Irlanda é a escolha estratégica. ${priority}, este destino combina perfeitamente com ${langDetail}. Você poderá crescer profissionalmente ${climate} e ${profile}, vivenciando a energia de ${cidades[0].name}.`;
  } else if (!isIreland && !isHybrid) {
    const langDetail = answers.idioma === 'portuguese' 
      ? 'a facilidade e o acolhimento do idioma Português' 
      : 'o charme europeu de um país receptivo';
    
    summary = `Portugal é o seu "match" ideal para ${objective}. Considerando que você está ${momento}, ${priority} se alinha perfeitamente com ${langDetail}. Lá você encontrará o ambiente perfeito para se estabelecer ${climate}, enquanto desfruta de cidades como ${cidades[0].name} ${profile}.`;
  } else {
    summary = `Seu perfil é incrivelmente versátil para ${objective}! Como você está ${momento} e ${priority}, tanto a estrutura corporativa da Irlanda quanto o estilo de vida de Portugal são excelentes opções. Você poderá crescer ${climate} e ${profile} em qualquer um desses destinos europeus de classe mundial.`;
  }

  return { country, visto, vistoExplanation, cidades, custoMedio: custo, custoExplanation, summary, flag };
};
