
import React, { useState } from 'react';
import { QUESTIONS } from '../constants';
import { UserAnswers } from '../types';

interface QuizProps {
  onComplete: (answers: UserAnswers) => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const currentQuestion = QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  const handleNext = (value?: string) => {
    if (isTransitioning) return;

    const valToSave = value !== undefined ? value : inputValue;
    
    if (!valToSave && !currentQuestion.options) return;

    const newAnswers = { ...answers, [currentQuestion.id]: valToSave };
    setAnswers(newAnswers);
    setInputValue('');

    if (currentStep < QUESTIONS.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      onComplete(newAnswers);
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setInputValue(answers[QUESTIONS[currentStep-1].id] || '');
    }
  };

  const isTextInput = !currentQuestion.options;

  return (
    <div className="glass-card rounded-[2.5rem] p-6 md:p-10 shadow-2xl min-h-[550px] md:min-h-[600px] flex flex-col relative overflow-hidden border-slate-200 dark:border-white/5 transition-all duration-300">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      <div className="mb-8 md:mb-10 relative z-10">
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={goBack}
            disabled={currentStep === 0}
            className={`group text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-2 transition-all font-semibold ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            <div className="p-2 rounded-lg bg-slate-200 dark:bg-white/5 group-hover:bg-slate-300 dark:group-hover:bg-white/10 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            Voltar
          </button>
          <div className="bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 px-3 md:px-4 py-1.5 rounded-full">
            <span className="text-[9px] md:text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Etapa {currentStep + 1} de {QUESTIONS.length}
            </span>
          </div>
        </div>
        <div className="w-full bg-slate-200 dark:bg-white/5 h-2 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(59,130,246,0.3)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className={`flex-1 transition-all duration-300 relative z-10 ${isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'}`}>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-3 leading-tight tracking-tight">
          {currentQuestion.text}
        </h2>
        {currentQuestion.description && (
          <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm md:text-base leading-relaxed">{currentQuestion.description}</p>
        )}

        <div className="grid grid-cols-1 gap-3">
          {isTextInput ? (
            <div className="space-y-4 animate-slide-up">
              <div className="relative group">
                <input
                  type={currentQuestion.type || 'text'}
                  placeholder={currentQuestion.placeholder}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                  className="w-full p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all text-lg font-medium shadow-sm group-hover:border-slate-300 dark:group-hover:border-white/20"
                  autoFocus
                />
              </div>
              <button
                onClick={() => handleNext()}
                disabled={!inputValue}
                className="w-full py-5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-lg shadow-xl shadow-blue-500/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
              >
                Continuar
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options?.map((option, index) => (
                <button
                  key={option.id}
                  onClick={() => handleNext(option.value)}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className={`animate-slide-up opacity-0 w-full p-4 md:p-5 text-left rounded-2xl border transition-all duration-300 flex items-center justify-between group relative overflow-hidden
                    ${answers[currentQuestion.id] === option.value 
                      ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.1)] dark:bg-blue-500/20' 
                      : 'border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900/50 hover:border-blue-300 dark:hover:border-white/20 hover:bg-slate-50 dark:hover:bg-white/10'
                    }`}
                >
                  <div className="flex items-center gap-4">
                    {option.icon && (
                      <span className={`text-xl p-3 rounded-xl transition-all duration-300 ${answers[currentQuestion.id] === option.value ? 'bg-blue-600 text-white scale-110 shadow-lg' : 'bg-slate-100 dark:bg-white/5 group-hover:bg-slate-200 dark:group-hover:bg-white/10 text-slate-700 dark:text-slate-300'}`}>
                        {option.icon}
                      </span>
                    )}
                    <span className={`font-bold text-sm md:text-lg ${answers[currentQuestion.id] === option.value ? 'text-blue-600 dark:text-white' : 'text-slate-700 dark:text-slate-200'}`}>
                      {option.label}
                    </span>
                  </div>
                  
                  <div className={`w-5 h-5 md:w-6 md:h-6 rounded-full border flex items-center justify-center transition-all duration-500
                    ${answers[currentQuestion.id] === option.value 
                      ? 'border-blue-500 bg-blue-500 rotate-0 scale-100' 
                      : 'border-slate-300 dark:border-white/20 rotate-90 scale-75 group-hover:scale-90 opacity-40'
                    }`}
                  >
                    {answers[currentQuestion.id] === option.value && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 md:h-4 md:w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-8 md:mt-10 pt-6 border-t border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-400 dark:text-slate-500 text-[9px] font-black uppercase tracking-[0.3em]">
        <span className="animate-pulse mr-2 text-blue-500">●</span> Inteligência Conexão Sem Limites
      </div>
    </div>
  );
};

export default Quiz;
