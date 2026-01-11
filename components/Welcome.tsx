
import React from 'react';

interface WelcomeProps {
  onStart: () => void;
}

const FeatureCard: React.FC<{ icon: string; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-6 hover:shadow-xl dark:hover:bg-white/10 transition-all group">
    <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">{icon}</div>
    <h3 className="text-slate-900 dark:text-white font-bold mb-2">{title}</h3>
    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Content */}
        <div className="text-left animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Conexão IA Sem Limites
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white leading-[1.1] mb-6 tracking-tight">
            Descubra seu <span className="text-gradient">Destino Ideal</span> na Europa.
          </h1>
          
          <div className="space-y-6 mb-10">
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              A partir do seu perfil, objetivos e momento de vida, nossa Inteligência Artificial analisa e cruza dados reais sobre vistos, custos, investimentos necessários, oportunidades e adaptação, indicando Portugal ou Irlanda como caminhos possíveis — com recomendação da cidade mais adequada ao seu perfil.
            </p>
            <p className="text-sm md:text-base text-slate-500 dark:text-slate-500 font-medium leading-relaxed max-w-xl border-l-2 border-blue-500/30 pl-4">
              Responda algumas perguntas e receba um relatório personalizado, desenvolvido para apoiar decisões conscientes, antes de investir tempo, dinheiro e energia na sua jornada fora do Brasil.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onStart}
              className="group relative bg-blue-600 hover:bg-blue-500 text-white font-black py-4 md:py-5 px-8 md:px-10 rounded-2xl transition-all duration-300 shadow-2xl shadow-blue-900/20 flex items-center justify-center gap-3 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <span className="text-base md:text-lg">Começar Agora</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            
            <div className="flex items-center gap-4 px-6 py-2">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                  </div>
                ))}
              </div>
              <div className="text-xs">
                <p className="text-slate-900 dark:text-white font-bold">+500 pessoas</p>
                <p className="text-slate-500">já fizeram o teste hoje</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Visuals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-slide-up delay-200">
          <div className="space-y-4 pt-0 md:pt-8">
            <FeatureCard 
              icon="⚡" 
              title="Análise Rápida" 
              desc="Diagnóstico estratégico em menos de 5 minutos, baseado no seu perfil financeiro, objetivos e caminhos possíveis na Europa."
            />
            <FeatureCard 
              icon="🛡️" 
              title="Segurança" 
              desc="Informações atualizadas sobre vistos e leis de imigração 2025."
            />
          </div>
          <div className="space-y-4">
            <FeatureCard 
              icon="🏙️" 
              title="Cidades" 
              desc="Indicações de cidades em Portugal ou na Irlanda, considerando seu estilo de vida, orçamento e planos de curto a médio prazo."
            />
            <FeatureCard 
              icon="🤝" 
              title="Suporte" 
              desc="Ao final, conecte-se com especialistas para tirar o plano do papel."
            />
          </div>
        </div>
      </div>

      <div className="mt-20 pt-10 border-t border-slate-200 dark:border-white/5 flex flex-wrap justify-center gap-6 md:gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
        <span className="text-slate-900 dark:text-white font-black text-xs md:text-sm uppercase tracking-widest">Portugal</span>
        <span className="text-slate-900 dark:text-white font-black text-xs md:text-sm uppercase tracking-widest">Irlanda</span>
        <span className="text-slate-900 dark:text-white font-black text-xs md:text-sm uppercase tracking-widest">Estudo</span>
        <span className="text-slate-900 dark:text-white font-black text-xs md:text-sm uppercase tracking-widest">Trabalho</span>
        <span className="text-slate-900 dark:text-white font-black text-xs md:text-sm uppercase tracking-widest">Imigração</span>
      </div>
    </div>
  );
};

export default Welcome;
