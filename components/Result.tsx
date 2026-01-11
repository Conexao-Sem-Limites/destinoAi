
import React from 'react';
import { Recommendation, CityDetail, UserAnswers } from '../types';

interface ResultProps {
  recommendation: Recommendation;
  answers: UserAnswers;
  onReset: () => void;
  onSimulate?: () => void;
}

const ResultCard: React.FC<{ icon: string; title: string; children: React.ReactNode; color: string; delayClass: string; tooltip?: string }> = ({ icon, title, children, color, delayClass, tooltip }) => (
  <div className={`bg-white dark:bg-slate-900/40 rounded-[2.5rem] p-6 md:p-8 border border-slate-200 dark:border-white/5 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col items-center text-center animate-slide-up opacity-0 ${delayClass} hover:shadow-2xl hover:scale-[1.02] hover:border-blue-500/30 transition-all duration-500 group relative overflow-visible cursor-default w-full backdrop-blur-xl`}>
    <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-10 group-hover:opacity-30 transition-opacity ${color.split(' ')[0]}`}></div>
    
    {tooltip && (
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 p-4 bg-slate-900 dark:bg-slate-800 text-white text-[11px] leading-relaxed rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-50 shadow-2xl translate-y-2 group-hover:translate-y-0 border border-white/10">
        <p className="font-black text-blue-400 mb-2 uppercase tracking-widest text-[9px]">💡 Dica Especialista</p>
        {tooltip}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900 dark:border-t-slate-800"></div>
      </div>
    )}

    <div className={`w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-3xl md:text-4xl mb-6 ${color} rounded-[1.5rem] md:rounded-[2rem] group-hover:rotate-12 group-hover:scale-110 transition-all duration-700 shadow-lg ring-4 ring-white/50 dark:ring-white/5`}>
      {icon}
    </div>
    
    <h4 className="text-[10px] md:text-[11px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
      {title}
      {tooltip && <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>}
    </h4>
    
    <div className="w-full text-slate-900 dark:text-slate-100 text-lg md:text-xl font-extrabold leading-snug group-hover:text-blue-600 dark:group-hover:text-white transition-colors">
      {children}
    </div>
  </div>
);

const CityBadge: React.FC<{ city: CityDetail; isIreland: boolean }> = ({ city, isIreland }) => (
  <div className={`flex items-center gap-3 px-4 py-3 rounded-[1.5rem] text-sm md:text-base font-bold border transition-all hover:shadow-lg hover:-translate-y-1 hover:scale-[1.03] active:scale-95 w-full justify-center
    ${isIreland 
      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/20' 
      : 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20 hover:border-orange-500/40 hover:bg-orange-500/20'
    }`}>
    <span className="text-xl">{city.icon}</span>
    <span className="truncate">{city.name}</span>
  </div>
);

const Result: React.FC<ResultProps> = ({ recommendation, answers, onReset, onSimulate }) => {
  const isIrelandOnly = recommendation.country === 'Irlanda';
  const nome = answers.nome || 'Explorador(a)';
  const primeiroNome = nome.split(' ')[0];

  const shareText = `Meu destino de intercâmbio ideal é ${recommendation.flag} ${recommendation.country}! ✈️ Descubra o seu também no Destino AI. #Intercambio #ConexaoSemLimites`;
  const encodedShareText = encodeURIComponent(shareText);

  const citiesList = recommendation.cidades.map(c => c.name).join(', ');

  const specialistMessage = `Olá! Acabei de gerar meu Relatório de Intercâmbio no Destino AI e gostaria de suporte especializado.

📌 PERFIL DO CLIENTE:
- Nome: ${nome}
- Idade: ${answers.idade || 'Não informada'} anos
- E-mail: ${answers.email || 'Não informado'}
- Sexo: ${answers.sexo || 'Não informado'}
- Embarque: ${answers.previsao || 'Não informado'}

✈️ RESULTADO DO TESTE:
- Destino Ideal: ${recommendation.country} ${recommendation.flag}
- Visto Indicado: ${recommendation.visto}
- Custo Mensal: ${recommendation.custoMedio}
- Cidades Sugeridas: ${citiesList}

Gostaria de agendar uma consultoria gratuita para tirar meus planos do papel!`;

  const encodedSpecialistMessage = encodeURIComponent(specialistMessage);
  const specialistUrl = `https://api.whatsapp.com/send/?phone=5511915626678&text=${encodedSpecialistMessage}`;

  return (
    <div className="space-y-10 md:space-y-12 pb-20 w-full max-w-5xl mx-auto">
      <div className="glass-card rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl animate-slide-up border-slate-200 dark:border-white/10">
        
        <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 p-12 md:p-24 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
             <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
             <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500 rounded-full blur-[120px] opacity-20 animate-pulse-slow delay-1000"></div>
          </div>
          
          <div className="relative z-10">
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 backdrop-blur-xl border border-white/20 text-[10px] md:text-[11px] font-black uppercase tracking-[0.4em] mb-8 animate-slide-up text-blue-300">
              Relatório Personalizado
            </div>
            
            <div className="flex flex-col items-center gap-6 md:gap-8 animate-slide-up delay-100">
               <div className="relative group cursor-pointer">
                 <div className="absolute inset-0 bg-white/20 blur-[60px] rounded-full scale-150 group-hover:scale-[2] transition-transform duration-1000 opacity-30"></div>
                 <div className="relative bg-white/10 backdrop-blur-3xl rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 shadow-3xl border border-white/20 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
                   <span className="text-7xl md:text-9xl block drop-shadow-2xl">{recommendation.flag}</span>
                 </div>
               </div>
               <div className="space-y-2">
                 <h1 className="text-5xl md:text-8xl font-black tracking-tighter drop-shadow-lg group-hover:scale-105 transition-transform duration-700">
                   {recommendation.country}
                 </h1>
                 <p className="text-white/60 text-sm md:text-lg font-medium tracking-[0.2em] uppercase">Estratégia Recomendada para {primeiroNome}</p>
               </div>
            </div>
          </div>
        </div>

        {/* AI Survival Simulation CTA */}
        <div className="px-6 md:px-16 mt-[-40px] relative z-20">
          <button 
            onClick={onSimulate}
            className="w-full bg-white dark:bg-slate-900 border-2 border-blue-500 p-6 md:p-8 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 group hover:bg-blue-50 transition-all duration-500"
          >
            <div className="flex items-center gap-6 text-left">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center text-3xl group-hover:rotate-12 transition-transform">🚀</div>
              <div>
                <h3 className="text-blue-600 font-black text-xl md:text-2xl uppercase tracking-tighter">AI Survival Simulation</h3>
                <p className="text-slate-500 text-sm font-medium">Veja como será sua primeira semana real com base na IA.</p>
              </div>
            </div>
            <div className="bg-blue-600 text-white font-black px-8 py-4 rounded-2xl group-hover:scale-105 transition-transform flex items-center gap-2">
              SIMULAR AGORA
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </button>
        </div>

        <div className="px-6 md:px-16 py-12">
          <div className="bg-blue-500/5 dark:bg-white/5 rounded-[2.5rem] md:rounded-[3.5rem] p-8 md:p-16 border border-blue-100 dark:border-white/5 relative group animate-slide-up delay-200 shadow-inner hover:bg-white dark:hover:bg-white/10 transition-all duration-700">
            <div className="absolute -top-10 -left-4 md:-top-12 md:-left-8 flex items-center justify-center">
              <div className="relative animate-float">
                <div className="absolute inset-0 bg-blue-600 rounded-3xl blur-2xl opacity-40"></div>
                <div className="relative bg-slate-950 p-3 rounded-[1.5rem] shadow-2xl border border-white/20">
                  <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 text-white w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl md:text-4xl">🎯</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pl-6 md:pl-10">
              <h3 className="text-blue-600 dark:text-blue-400 font-black text-[11px] md:text-[12px] uppercase tracking-[0.4em] mb-6 mt-2">
                Perfil de Compatibilidade
              </h3>
              <p className="text-slate-800 dark:text-slate-200 leading-relaxed text-xl md:text-3xl font-bold italic tracking-tight opacity-90">
                "{recommendation.summary}"
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 md:px-16 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <ResultCard 
              icon="🛂" 
              title="Caminho Legal" 
              color="bg-violet-500/10 text-violet-600 dark:text-violet-400"
              delayClass="delay-300"
              tooltip={recommendation.vistoExplanation}
            >
              <div className="text-violet-900 dark:text-violet-100 uppercase tracking-tight">
                {recommendation.visto}
              </div>
            </ResultCard>

            <ResultCard 
              icon="💶" 
              title="Economia Mensal" 
              color="bg-amber-500/10 text-amber-600 dark:text-amber-400"
              delayClass="delay-400"
              tooltip={recommendation.custoExplanation}
            >
              <div className="text-amber-900 dark:text-amber-100 uppercase tracking-tight">
                {recommendation.custoMedio}
              </div>
            </ResultCard>

            <div className="sm:col-span-2 lg:col-span-1">
               <ResultCard 
                icon="🗺️" 
                title="Melhores Cidades" 
                color="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                delayClass="delay-500"
              >
                <div className={`grid gap-3 mt-2 w-full ${recommendation.cidades.length > 2 ? 'grid-cols-1 xs:grid-cols-2' : 'grid-cols-1'}`}>
                  {recommendation.cidades.map((city) => (
                    <CityBadge 
                      key={city.name} 
                      city={city} 
                      isIreland={isIrelandOnly || ['Dublin', 'Cork', 'Limerick', 'Galway'].includes(city.name)} 
                    />
                  ))}
                </div>
              </ResultCard>
            </div>
          </div>

          <div className="mt-16 pt-10 border-t border-slate-100 dark:border-white/5 space-y-10">
            
            <div className="flex flex-col items-center gap-6 animate-slide-up delay-600">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em]">Compartilhar sua jornada</span>
              <div className="flex items-center gap-6">
                <a 
                  href={`https://wa.me/?text=${encodedShareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-[1.5rem] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center hover:bg-emerald-500 hover:text-white hover:scale-115 hover:rotate-6 transition-all duration-500 shadow-xl border border-emerald-500/20"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86(0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
                <a 
                  href={`https://twitter.com/intent/tweet?text=${encodedShareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-[1.5rem] bg-slate-900/5 dark:bg-white/5 text-slate-900 dark:text-white flex items-center justify-center hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-black hover:scale-115 hover:-rotate-6 transition-all duration-500 shadow-xl border border-slate-200 dark:border-white/10"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 animate-slide-up delay-700">
              <a 
                href={specialistUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-[2] bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg md:text-xl py-6 md:py-8 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-emerald-900/20 flex items-center justify-center gap-4 transition-all hover:-translate-y-2 hover:shadow-emerald-500/40 active:scale-[0.98] group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:rotate-12 transition-transform duration-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86(0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Falar com Especialista Agora
              </a>
              <button 
                onClick={onReset}
                className="flex-1 bg-slate-200/50 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-slate-400 font-black text-lg py-6 md:py-8 rounded-[2rem] md:rounded-[2.5rem] flex items-center justify-center gap-3 transition-all hover:shadow-2xl active:scale-95 border border-slate-300 dark:border-white/5"
              >
                Refazer Teste
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center animate-slide-up delay-1000">
        <p className="text-[11px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.5em] leading-relaxed">
          Destino AI Intelligence Engine • v2.6.0 • {new Date().toLocaleDateString('pt-BR')}
        </p>
      </div>
    </div>
  );
};

export default Result;
