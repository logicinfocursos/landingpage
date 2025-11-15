import React from 'react';
import { TechCard } from './components/TechCard';
import { ChatSection } from './components/ChatSection';
import { TECH_STACK, MODEL_DATA } from './constants';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import { Cpu, Layers, MessageSquare } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                Gemini<span className="font-light">Stack</span>
              </span>
            </div>
            <div className="flex gap-4 text-sm text-slate-400">
              <a href="#capabilities" className="hover:text-white transition-colors">Capacidades</a>
              <a href="#analytics" className="hover:text-white transition-colors">Desempenho</a>
              <a href="#chat" className="hover:text-white transition-colors">Consultor</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
        
        {/* Hero Section */}
        <section className="text-center space-y-6 pt-12">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white">
            Construa Mais Rápido com <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400">
              React & Gemini
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-400">
            Explore as tecnologias que utilizo para gerar aplicações web modernas e poderosas. 
            Desde UI de alto desempenho até raciocínio de IA multimodal.
          </p>
        </section>

        {/* Capabilities Grid */}
        <section id="capabilities" className="space-y-8">
          <div className="flex items-center gap-3 mb-8">
            <Layers className="text-blue-500 w-6 h-6" />
            <h2 className="text-3xl font-bold text-white">Tecnologias Suportadas</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECH_STACK.map((item) => (
              <TechCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Split Section: Analytics & Chat */}
        <section className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Analytics */}
          <div id="analytics" className="space-y-6">
             <div className="flex items-center gap-3 mb-4">
              <Cpu className="text-purple-500 w-6 h-6" />
              <h2 className="text-3xl font-bold text-white">Desempenho do Modelo</h2>
            </div>
            <p className="text-slate-400">
              Comparando diferentes modelos no meu kit de ferramentas com base em Velocidade (Latência), Manipulação de Complexidade e tamanho da Janela de Contexto.
            </p>
            
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={MODEL_DATA}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Velocidade"
                    dataKey="speed"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="#3b82f6"
                    fillOpacity={0.3}
                  />
                  <Radar
                    name="Complexidade"
                    dataKey="complexity"
                    stroke="#a855f7"
                    strokeWidth={2}
                    fill="#a855f7"
                    fillOpacity={0.3}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                    itemStyle={{ color: '#e2e8f0' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right: Chat */}
          <div id="chat" className="space-y-6">
            <div className="flex items-center gap-3 mb-4">
              <MessageSquare className="text-emerald-500 w-6 h-6" />
              <h2 className="text-3xl font-bold text-white">Pergunte ao Especialista</h2>
            </div>
            <p className="text-slate-400">
              Tem dúvidas sobre bibliotecas específicas ou como eu lido com integrações de backend? Pergunte diretamente abaixo.
            </p>
            <ChatSection />
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-24 py-12 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Gerado por Gemini 2.5 Flash. Construído com React & Tailwind.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;