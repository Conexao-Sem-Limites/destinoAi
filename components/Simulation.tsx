
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { UserAnswers, Recommendation } from '../types';

interface SimulationProps {
  answers: UserAnswers;
  recommendation: Recommendation;
  onBack: () => void;
}

const Simulation: React.FC<SimulationProps> = ({ answers, recommendation, onBack }) => {
  const [loading, setLoading] = useState(true);
  const [simulationData, setSimulationData] = useState<any>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'model'; text: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const runSimulation = async () => {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        Aja como um Concierge Digital de Intercâmbio de Luxo especializado em ${recommendation.country}.
        O usuário se chama ${answers.nome}, tem ${answers.idade} anos e o objetivo é ${answers.objetivo}.
        Seu orçamento é ${answers.orcamento} e perfil de gastos ${answers.perfil}.
        Cidade principal para simulação: ${recommendation.cidades[0].name}.
        
        Gere um relatório técnico-estratégico da primeira semana EM PORTUGUÊS BRASIL com os seguintes campos em JSON:
        1. "header": { "status": string, "weatherForecast": string, "localAlert": string }
        2. "itinerary": array de 7 objetos { "day": number, "activity": string, "strategicValue": string, "estimatedCost": string, "insiderTip": string }
        3. "survivalData": { "bestBank": string, "mobileOperator": string, "supermarket": string, "unexpectedFee": string }
        4. "languageHack": string (uma gíria ou frase essencial local).
        
        Seja específico, inovador e traga dados reais de 2025.
      `;

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
          config: { 
            responseMimeType: "application/json",
            thinkingConfig: { thinkingBudget: 0 }
          }
        });
        
        const data = JSON.parse(response.text || '{}');
        setSimulationData(data);
      } catch (error) {
        console.error("Erro na simulação:", error);
      } finally {
        setLoading(false);
      }
    };

    runSimulation();
  }, [answers, recommendation]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const handleSendMessage = async (textOverride?: string) => {
    const message = textOverride || chatMessage;
    if (!message.trim() || isTyping) return;

    const newUserMessage = { role: 'user' as const, text: message };
    setChatHistory(prev => [...prev, newUserMessage]);
    setChatMessage('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: `Você é a "Aura", uma interface neural de suporte a intercâmbio em ${recommendation.country}.
          Você tem acesso aos dados de ${answers.nome}.
          COMPORTAMENTO:
          - Use Português do Brasil (PT-BR) de forma tecnológica, limpa e eficiente.
          - Responda APENAS sobre: viagens, vistos, imigração, custo de vida, moradia, trabalho e cultura local.
          - Se o assunto for fora disso, use: "Solicitação fora do protocolo de destino. Como posso ajudar com sua imigração para ${recommendation.country}?"
          - Traga dados ultra-específicos (ex: nomes de apps de transporte locais, bairros bons, etc).`,
        },
      });

      const result = await chat.sendMessageStream({ message });
      let fullResponse = "";
      
      setChatHistory(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
        fullResponse += chunk.text;
        setChatHistory(prev => {
          const newHistory = [...prev];
          newHistory[newHistory.length - 1].text = fullResponse;
          return newHistory;
        });
      }
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'model', text: "Erro na transmissão de dados. Reinicie a conexão." }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 text-white p-6 overflow-hidden">
        <div className="relative w-32 h-32 md:w-48 md:h-48 mb-12">
            <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-t-4 border-blue-500 rounded-full animate-spin"></div>
            <div className="absolute inset-4 border-4 border-purple-500/20 rounded-full"></div>
            <div className="absolute inset-4 border-b-4 border-purple-500 rounded-full animate-spin-reverse" style={{animationDirection: 'reverse'}}></div>
            <div className="absolute inset-0 flex items-center justify-center font-tech font-black text-2xl animate-pulse">AI</div>
        </div>
        <div className="text-center space-y-4 max-w-md">
            <h2 className="text-3xl font-tech font-black uppercase tracking-[0.2em] text-blue-400">Iniciando Simulação</h2>
            <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 animate-[scan_2s_ease-in-out_infinite]"></div>
            </div>
            <p className="text-slate-500 font-medium animate-pulse">Sincronizando dados de {recommendation.cidades[0].name}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-4 pb-20 w-full max-w-[1920px] mx-auto transition-all duration-500">
      {/* Header Interativo Estilo HUD */}
      <div className="flex flex-col xl:flex-row gap-6 mb-10 animate-slide-up">
        <div className="flex-1 glass-panel rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 border-l-4 border-l-blue-500">
            <button onClick={onBack} className="group p-4 bg-slate-200/50 dark:bg-white/5 rounded-2xl hover:bg-blue-600 transition-all active:scale-95">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-700 dark:text-white group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl md:text-5xl font-tech font-black text-slate-900 dark:text-white uppercase tracking-tighter">
                   Relatório <span className="text-blue-500">Alpha</span>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 font-bold uppercase text-xs tracking-[0.3em] mt-1">
                   Interface de Sobrevivência: {recommendation.country} v2025
                </p>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                <div className="bg-blue-500/10 dark:bg-blue-500/20 p-4 rounded-2xl border border-blue-500/20 text-center">
                    <span className="block text-[10px] font-black text-blue-500 uppercase">Clima Atual</span>
                    <span className="text-xl font-bold dark:text-white">{simulationData?.header?.weatherForecast || "---"}</span>
                </div>
                <div className="bg-purple-500/10 dark:bg-purple-500/20 p-4 rounded-2xl border border-purple-500/20 text-center">
                    <span className="block text-[10px] font-black text-purple-500 uppercase">Status Local</span>
                    <span className="text-xl font-bold dark:text-white uppercase tracking-tighter">{simulationData?.header?.status || "Operacional"}</span>
                </div>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Painel Central: Itinerário 7 Dias */}
        <div className="xl:col-span-8 space-y-6">
            <div className="flex items-center justify-between px-4">
                <h3 className="text-xl font-tech font-bold text-slate-800 dark:text-white flex items-center gap-3">
                    <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                    PLANO DE IMPLANTAÇÃO (7 DIAS)
                </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-6">
                {simulationData?.itinerary?.map((item: any, idx: number) => (
                    <div key={idx} className="glass-panel rounded-[2.5rem] p-6 border-b-4 border-b-slate-300 dark:border-b-white/5 hover:border-b-blue-500 transition-all duration-500 group relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-20 h-20 bg-blue-500/5 rounded-full group-hover:scale-[3] transition-transform duration-1000"></div>
                        <div className="flex items-start justify-between mb-4 relative z-10">
                            <span className="text-4xl font-tech font-black text-blue-500/20 group-hover:text-blue-500 transition-colors">0{item.day}</span>
                            <div className="px-3 py-1 bg-slate-100 dark:bg-white/5 rounded-lg text-[10px] font-black text-slate-500">{item.estimatedCost}</div>
                        </div>
                        <h4 className="text-xl font-black text-slate-900 dark:text-white mb-2 leading-tight group-hover:translate-x-1 transition-transform">{item.activity}</h4>
                        <div className="space-y-3 relative z-10">
                            <div className="p-3 bg-blue-500/5 dark:bg-blue-500/10 rounded-xl">
                                <span className="block text-[9px] font-black text-blue-500 uppercase mb-1">Valor Estratégico</span>
                                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{item.strategicValue}</p>
                            </div>
                            <div className="p-3 bg-purple-500/5 dark:bg-purple-500/10 rounded-xl">
                                <span className="block text-[9px] font-black text-purple-500 uppercase mb-1">Insider Tip</span>
                                <p className="text-xs text-slate-500 dark:text-slate-400 italic">"{item.insiderTip}"</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Sidebar Direita: Inteligência e Chat */}
        <div className="xl:col-span-4 space-y-8 flex flex-col h-full">
            
            {/* Cards de Inteligência Local */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-4">
                <div className="glass-panel rounded-[2rem] p-6 border border-amber-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-xl">🛡️</div>
                        <h4 className="font-tech font-black text-sm uppercase tracking-widest text-amber-600">Alerta de Protocolo</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-bold leading-relaxed">
                        {simulationData?.header?.localAlert || "Verifique sempre a validade do seu seguro saúde antes do desembarque."}
                    </p>
                </div>

                <div className="glass-panel rounded-[2rem] p-6 border border-emerald-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-xl">🧬</div>
                        <h4 className="font-tech font-black text-sm uppercase tracking-widest text-emerald-600">Dicionário Neural</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-bold leading-relaxed">
                       Expressão Chave: <span className="text-emerald-500 text-lg block mt-1">{simulationData?.languageHack || "Fique atento ao sotaque local."}</span>
                    </p>
                </div>
            </div>

            {/* NEURAL CHAT INTERFACE */}
            <div className="glass-panel rounded-[2.5rem] flex flex-col h-[500px] md:h-[600px] border border-blue-500/30 overflow-hidden shadow-2xl relative flex-1">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 animate-scan"></div>
                
                <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
                    <div>
                        <h4 className="font-tech font-black text-base uppercase tracking-widest">Aura Intelligence</h4>
                        <p className="text-[10px] text-blue-400 uppercase font-black tracking-widest">Protocolo: Imigração Segura</p>
                    </div>
                    <div className="flex gap-1">
                        <div className="w-1 h-4 bg-blue-500 animate-pulse"></div>
                        <div className="w-1 h-6 bg-blue-500 animate-pulse delay-75"></div>
                        <div className="w-1 h-3 bg-blue-500 animate-pulse delay-150"></div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-white/5 dark:bg-black/10">
                    {chatHistory.length === 0 && (
                        <div className="text-center py-12 space-y-6 opacity-80">
                            <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto text-4xl animate-float">🤖</div>
                            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest px-6">
                                Sistema online, {answers.nome}. Como posso auxiliar na sua logística em {recommendation.country}?
                            </p>
                            <div className="flex flex-wrap gap-2 justify-center px-4">
                                {["Melhor banco?", "Apps essenciais?", "Transporte público?", "Vagas de emprego?"].map(q => (
                                    <button 
                                        key={q} 
                                        onClick={() => handleSendMessage(q)}
                                        className="text-[10px] font-black py-2.5 px-4 bg-white dark:bg-white/5 hover:bg-blue-600 hover:text-white rounded-xl transition-all border border-slate-200 dark:border-white/10 uppercase tracking-tighter"
                                    >
                                        {q}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {chatHistory.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                            <div className={`max-w-[90%] p-4 rounded-3xl text-sm font-medium leading-relaxed ${
                                msg.role === 'user' 
                                    ? 'bg-blue-600 text-white rounded-tr-none shadow-xl border border-blue-400' 
                                    : 'bg-slate-200/80 dark:bg-white/10 text-slate-800 dark:text-slate-100 rounded-tl-none border border-white/20'
                            }`}>
                                {msg.text || (isTyping && i === chatHistory.length - 1 ? "ANALISANDO DADOS..." : "")}
                            </div>
                        </div>
                    ))}
                    <div ref={chatEndRef} />
                </div>

                <div className="p-4 bg-slate-100/50 dark:bg-slate-900/50 backdrop-blur-md">
                    <div className="relative group">
                        <input 
                            type="text" 
                            value={chatMessage}
                            onChange={(e) => setChatMessage(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="SOLICITE INFORMAÇÕES ADICIONAIS..."
                            className="w-full bg-white dark:bg-slate-950 border-2 border-slate-200 dark:border-white/10 rounded-2xl py-5 pl-5 pr-16 text-xs font-black uppercase tracking-widest focus:ring-4 focus:ring-blue-500/20 outline-none transition-all dark:text-white group-hover:border-blue-500/50"
                        />
                        <button 
                            onClick={() => handleSendMessage()}
                            disabled={isTyping}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-500 transition-all shadow-lg active:scale-90 disabled:opacity-50"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
      
      {/* Footer Técnico */}
      <div className="mt-12 text-center opacity-30">
          <p className="text-[10px] font-tech font-bold uppercase tracking-[0.5em] text-slate-500 dark:text-slate-400">
             Cryptographic Simulation ID: {Math.random().toString(36).substring(7).toUpperCase()} • Real-time Data Feed Enabled
          </p>
      </div>
    </div>
  );
};

export default Simulation;
