import React, { useEffect, useState } from 'react';
import { WORKFLOWS, CHECKLIST_DAYS } from '../constants';
import { ArrowLeft, Printer, Zap, CheckCircle2, TrendingUp, Cpu, Lightbulb, ArrowDown, Layers, MousePointerClick, Hash, Database, Globe, Terminal, Play, CornerDownRight } from 'lucide-react';

interface InfographicEbookProps {
  onBack: () => void;
}

export const InfographicEbook: React.FC<InfographicEbookProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState<number | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll spy to update active section in nav
  useEffect(() => {
    const handleScroll = () => {
        const scrollPosition = window.scrollY + 200; // Offset
        WORKFLOWS.forEach((wf) => {
            const element = document.getElementById(`wf-${wf.id}`);
            if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
                setActiveSection(wf.id);
            }
        });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-slate-900 min-h-screen pb-20 flex flex-col items-center font-sans antialiased text-slate-900">
      
      {/* ================= STICKY NAVIGATION HEADER (WEB ONLY) ================= */}
      <div className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl print:hidden transition-all duration-300">
        <div className="max-w-[210mm] mx-auto px-4 h-16 flex items-center justify-between">
             <div className="flex items-center gap-4">
                <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full transition-colors group" title="Back to Home">
                    <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-white" />
                </button>
                <div className="font-serif font-bold text-white text-lg tracking-tight hidden sm:block">
                    SheEcomAI <span className="text-brand-500">Playbook</span>
                </div>
             </div>

             {/* Workflow Jump Links */}
             <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide px-2">
                {WORKFLOWS.map((wf) => (
                    <button
                        key={wf.id}
                        onClick={() => scrollToId(`wf-${wf.id}`)}
                        className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold transition-all border ${
                            activeSection === wf.id 
                            ? 'bg-brand-600 border-brand-500 text-white shadow-lg shadow-brand-900/50' 
                            : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white'
                        }`}
                        title={wf.title}
                    >
                        {wf.id}
                    </button>
                ))}
             </div>

             <button 
                onClick={handlePrint}
                className="flex items-center gap-2 bg-white text-slate-900 px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors shadow-lg"
            >
                <Printer className="w-4 h-4" /> <span className="hidden sm:inline">Print PDF</span>
            </button>
        </div>
      </div>

      {/* Spacer for print */}
      <div className="h-8 print:hidden"></div>

      {/* ================= PAGE 1: COVER DESIGN (Intersecting Magazine Style) ================= */}
      <div className="bg-slate-900 w-full max-w-[210mm] aspect-[1/1.414] shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none mb-8 print:mb-0 print:break-after-page flex flex-col">
        
        {/* Background Layers */}
        <div className="absolute inset-0 z-0">
             {/* Diagonal Split */}
            <div className="absolute top-0 right-0 w-[120%] h-[120%] bg-white transform -skew-x-[20deg] translate-x-[40%]"></div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col p-0">
            {/* Top Bar */}
            <div className="px-12 pt-12 flex justify-between items-start">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-600 flex items-center justify-center text-white">
                        <Zap className="w-6 h-6 fill-current" />
                    </div>
                    <div>
                        <div className="text-white text-lg font-bold tracking-[0.2em] uppercase">SheEcomAI</div>
                        <div className="text-slate-400 text-[10px] uppercase tracking-widest">Automation Intelligence</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="bg-black text-white px-4 py-1 text-xs font-bold uppercase tracking-widest inline-block mb-1">Vol. 01</div>
                    <div className="text-slate-900 font-serif italic">2025 Edition</div>
                </div>
            </div>

            {/* Main Title Area (Intersecting) */}
            <div className="px-12 mt-20 relative">
                <h1 className="text-[100px] leading-[0.85] font-black tracking-tighter text-white mix-blend-difference relative z-20">
                    AUTO<br/>MATION<br/>
                    <span className="text-brand-500">SYSTEMS</span>
                </h1>
                
                {/* Image Intersecting Text */}
                <div className="absolute top-10 right-0 w-[350px] h-[450px] bg-slate-200 z-10 shadow-2xl border-8 border-white transform rotate-3">
                    <img 
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                        className="w-full h-full object-cover object-top filter contrast-110 grayscale"
                        alt="Mandy Portrait"
                    />
                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-brand-600 text-white p-6 w-32 h-32 flex flex-col items-center justify-center shadow-lg">
                        <span className="text-4xl font-bold">7</span>
                        <span className="text-xs text-center font-medium uppercase leading-tight">Proven<br/>Blueprints</span>
                    </div>
                </div>
            </div>

            {/* Bottom Info */}
            <div className="mt-auto px-12 pb-12 w-1/2">
                <p className="text-slate-400 text-xl font-light leading-relaxed border-l-4 border-brand-500 pl-6 mb-8">
                    "Tài liệu mật giúp Ecom Manager nhân bản năng suất x10 và thoát khỏi vòng xoáy sự vụ."
                </p>
                <div className="flex items-center gap-4">
                    <div className="text-white text-xs font-bold uppercase tracking-widest">Authored By</div>
                    <div className="h-px w-12 bg-slate-700"></div>
                    <div className="text-white font-serif text-2xl font-bold">Mandy Vu</div>
                </div>
            </div>
        </div>
      </div>

      {/* ================= WORKFLOW DETAILS (Split Screen Cheat Sheet) ================= */}
      {WORKFLOWS.map((wf, index) => (
        <div id={`wf-${wf.id}`} key={wf.id} className="bg-white w-full max-w-[210mm] aspect-[1/1.414] shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none mb-8 print:mb-0 print:break-after-page flex flex-col">
            
            {/* === TOP HALF: BUSINESS STRATEGY (Light) === */}
            <div className="bg-slate-50 h-[40%] p-10 relative border-b-4 border-brand-600">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <wf.icon className="w-64 h-64 text-slate-900" />
                </div>

                <div className="flex justify-between items-start relative z-10 mb-6">
                    <div className="flex items-center gap-3">
                        <span className="bg-black text-white text-sm font-bold px-3 py-1 rounded-sm uppercase tracking-wider">System #{wf.id}</span>
                        <div className="flex items-center gap-1 text-xs font-bold text-slate-500 uppercase tracking-widest border border-slate-300 px-2 py-1 rounded-sm">
                             {wf.detailedContent.difficulty}
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="text-brand-600 font-bold text-lg flex items-center justify-end gap-2">
                            <TrendingUp className="w-5 h-5" /> ROI
                        </div>
                        <div className="text-slate-900 font-bold text-xl">{wf.detailedContent.roi}</div>
                    </div>
                </div>

                <h2 className="text-4xl font-black font-serif text-slate-900 uppercase tracking-tight mb-4">{wf.title}</h2>
                <p className="text-slate-600 text-lg font-serif italic max-w-2xl leading-relaxed border-l-4 border-slate-300 pl-4">
                    "{wf.goal}"
                </p>

                {/* Overlapping "Bridge" Element */}
                <div className="absolute -bottom-8 left-10 bg-brand-600 text-white px-6 py-4 shadow-xl z-20 flex items-center gap-3 rounded-sm">
                    <MousePointerClick className="w-5 h-5" />
                    <div>
                        <div className="text-[10px] font-bold uppercase opacity-80">Trigger Event</div>
                        <div className="font-bold text-sm">{wf.trigger}</div>
                    </div>
                </div>
            </div>

            {/* === BOTTOM HALF: TECHNICAL EXECUTION (Dark/Tech) === */}
            <div className="flex-1 bg-slate-900 p-10 pt-16 text-white relative flex flex-col">
                
                {/* 1. Logic Diagram */}
                <div className="mb-8">
                    <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-brand-400 mb-6 flex items-center gap-2">
                        <Cpu className="w-4 h-4" /> Logic Blueprint
                    </h3>
                    <div className="flex flex-col gap-0 border-l border-slate-700 ml-3">
                        {wf.detailedContent.logic.map((step, i) => (
                            <div key={i} className="relative pl-8 pb-6 last:pb-0 group">
                                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-slate-700 border-2 border-slate-900 group-hover:bg-brand-500 transition-colors"></div>
                                <div className="bg-slate-800/50 border border-slate-700 p-3 rounded hover:border-brand-500/50 transition-colors">
                                    <span className="text-brand-400 font-mono text-xs font-bold mr-2">{i+1}.</span>
                                    <span className="text-sm font-mono text-slate-300">{step}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 2. REAL WORLD SIMULATION (The "Intersecting" Value) */}
                <div className="mt-auto bg-black rounded-lg border border-slate-800 p-0 overflow-hidden relative">
                    <div className="bg-slate-800 px-4 py-2 flex items-center justify-between border-b border-slate-700">
                        <div className="flex items-center gap-2">
                            <Terminal className="w-3 h-3 text-slate-400" />
                            <span className="text-[10px] font-mono uppercase text-slate-400">Simulation Console</span>
                        </div>
                        <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-500"></div>
                            <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                            <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        </div>
                    </div>
                    
                    <div className="p-5 font-mono text-xs grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* INPUT */}
                        <div>
                            <div className="text-slate-500 mb-2 flex items-center gap-1 font-bold">
                                <ArrowDown className="w-3 h-3" /> INPUT (User)
                            </div>
                            <div className="text-green-400 bg-green-900/10 p-3 rounded border border-green-900/30 whitespace-pre-wrap">
                                {wf.detailedContent.exampleInput}
                            </div>
                        </div>

                        {/* OUTPUT */}
                        <div>
                             <div className="text-slate-500 mb-2 flex items-center gap-1 font-bold">
                                <CornerDownRight className="w-3 h-3" /> OUTPUT (System)
                            </div>
                            <div className="text-brand-300 bg-brand-900/10 p-3 rounded border border-brand-900/30 whitespace-pre-wrap">
                                {wf.detailedContent.exampleOutput}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Page Footer */}
             <div className="bg-slate-900 px-10 pb-4 flex justify-between items-center text-[9px] font-mono text-slate-600 uppercase">
                <span>SheEcomAI Automation Playbook</span>
                <span>Page {index + 2}</span>
            </div>
        </div>
      ))}

      {/* ================= BACK COVER (Minimalist Bold) ================= */}
      <div className="bg-brand-600 w-full max-w-[210mm] aspect-[1/1.414] shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none flex flex-col justify-center items-center text-center p-12 text-white">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            <h2 className="text-[120px] font-black leading-none mb-0 tracking-tighter mix-blend-overlay opacity-50">EXECUTE</h2>
            
            <div className="bg-white text-slate-900 p-12 shadow-2xl max-w-lg transform -rotate-2 relative z-10">
                <h3 className="text-3xl font-black font-serif mb-4 uppercase">Your Turn</h3>
                <p className="text-lg font-serif italic mb-8">
                    "Knowledge is only potential power.<br/>Action is real power."
                </p>
                <div className="flex flex-col gap-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Download Source Code</p>
                    <div className="text-2xl font-bold bg-slate-100 py-3 px-6 rounded border-2 border-slate-900 font-mono">
                        sheecomai.com/library
                    </div>
                </div>
            </div>

            <div className="absolute bottom-12 font-mono text-xs opacity-60">
                © 2025 SheEcomAI. All rights reserved.
            </div>
      </div>

    </div>
  );
};