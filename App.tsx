
import React, { useState, useEffect } from 'react';
import Welcome from './components/Welcome';
import Quiz from './components/Quiz';
import Result from './components/Result';
import Simulation from './components/Simulation';
import { UserAnswers, Recommendation } from './types';
import { calculateRecommendation } from './services/logic';

enum ViewState {
  WELCOME,
  QUIZ,
  RESULT,
  SIMULATION
}

const Header: React.FC<{ theme: 'light' | 'dark'; onToggleTheme: () => void }> = ({ theme, onToggleTheme }) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 py-4 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/20 backdrop-blur-md border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="flex items-center gap-3">
        <img 
          src="https://i.ibb.co/938th8hB/logo-novo.jpg" 
          alt="logo" 
          className="h-8 md:h-10 w-auto object-contain rounded-lg"
        />
        <span className="text-slate-900 dark:text-white font-bold text-base md:text-lg hidden sm:block">
          Conexão Sem Limites
        </span>
      </div>
      
      <div className="flex items-center gap-2 md:gap-4">
        <button 
          onClick={onToggleTheme}
          className="p-2 rounded-xl bg-slate-200 dark:bg-white/5 hover:bg-slate-300 dark:hover:bg-white/10 text-slate-700 dark:text-white/70 transition-all active:scale-95 border border-slate-300 dark:border-white/10"
          title={theme === 'light' ? 'Ativar Modo Escuro' : 'Ativar Modo Claro'}
        >
          {theme === 'light' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </button>
        <button 
          onClick={() => window.location.href = 'https://conexaosemlimites.com'}
          className="px-3 md:px-4 py-2 rounded-xl bg-slate-900 dark:bg-white/5 hover:bg-slate-800 dark:hover:bg-white/10 text-white dark:text-white/70 hover:text-white text-xs font-semibold border border-transparent dark:border-white/10 transition-all active:scale-95"
        >
          Sair do Destino AI
        </button>
      </div>
    </header>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.WELCOME);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [result, setResult] = useState<Recommendation | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const startQuiz = () => {
    setAnswers({});
    setView(ViewState.QUIZ);
  };

  const handleQuizComplete = (finalAnswers: UserAnswers) => {
    setAnswers(finalAnswers);
    const recommendation = calculateRecommendation(finalAnswers);
    setResult(recommendation);
    setView(ViewState.RESULT);
  };

  const handleSimulate = () => {
    setView(ViewState.SIMULATION);
  };

  const reset = () => {
    setView(ViewState.WELCOME);
    setResult(null);
  };

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-200 selection:bg-blue-500/30 transition-colors duration-300">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      
      <main className="pt-24 pb-12 flex flex-col items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-4xl">
          {view === ViewState.WELCOME && (
            <Welcome onStart={startQuiz} />
          )}
          
          <div className="max-w-4xl mx-auto w-full">
            {view === ViewState.QUIZ && (
              <div className="max-w-2xl mx-auto">
                <Quiz onComplete={handleQuizComplete} />
              </div>
            )}
            
            {view === ViewState.RESULT && result && (
              <Result 
                recommendation={result} 
                answers={answers} 
                onReset={reset} 
                onSimulate={handleSimulate}
              />
            )}

            {view === ViewState.SIMULATION && result && (
              <Simulation 
                answers={answers} 
                recommendation={result} 
                onBack={() => setView(ViewState.RESULT)} 
              />
            )}
          </div>
        </div>
      </main>
      
      <footer className="py-8 text-slate-400 dark:text-slate-600 text-[10px] uppercase tracking-[0.3em] text-center">
        &copy; {new Date().getFullYear()} Destino AI • Inteligência em Intercâmbio
      </footer>
    </div>
  );
};

export default App;
