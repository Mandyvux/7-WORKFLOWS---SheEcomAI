import React, { useState } from 'react';
import { WORKFLOWS } from '../constants';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const Workflows: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(1);

  const activeWorkflow = WORKFLOWS.find(w => w.id === activeId) || WORKFLOWS[0];

  return (
    <section id="workflows" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">7 Workflow "Thần Thánh"</h2>
          <p className="text-gray-600">Hệ thống vận hành SheEcomAI.com giúp tiết kiệm 30-40 giờ mỗi tháng.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          {/* Navigation - Sidebar on Desktop, Horizontal Scroll on Mobile */}
          <div className="lg:w-1/3 flex lg:flex-col overflow-x-auto lg:overflow-visible gap-3 pb-4 lg:pb-0 scrollbar-hide">
            {WORKFLOWS.map((wf) => {
              const Icon = wf.icon;
              const isActive = wf.id === activeId;
              return (
                <button
                  key={wf.id}
                  onClick={() => setActiveId(wf.id)}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all text-left min-w-[280px] lg:min-w-0 border ${
                    isActive 
                      ? 'bg-white border-brand-500 shadow-md transform scale-102 ring-1 ring-brand-500' 
                      : 'bg-white/50 border-transparent hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${isActive ? 'bg-brand-100 text-brand-700' : 'bg-gray-100 text-gray-500'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className={`font-semibold text-sm ${isActive ? 'text-brand-900' : 'text-gray-600'}`}>{wf.title}</h4>
                    <p className="text-xs text-gray-400 line-clamp-1">{wf.shortDesc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Content Area */}
          <div className="lg:w-2/3 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-stone-100">
             <div className="flex items-start justify-between mb-8">
                <div>
                   <div className="flex items-center gap-2 mb-2">
                      <span className="bg-brand-100 text-brand-800 text-xs font-bold px-2 py-1 rounded-md uppercase">Workflow #{activeWorkflow.id}</span>
                   </div>
                   <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">{activeWorkflow.shortDesc}</h3>
                </div>
                <activeWorkflow.icon className="w-12 h-12 text-brand-200 hidden sm:block" />
             </div>

             <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                   <h4 className="font-bold text-amber-800 text-sm mb-1">MỤC TIÊU</h4>
                   <p className="text-amber-900 text-sm">{activeWorkflow.goal}</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                   <h4 className="font-bold text-blue-800 text-sm mb-1">KÍCH HOẠT (TRIGGER)</h4>
                   <p className="text-blue-900 text-sm">{activeWorkflow.trigger}</p>
                </div>
             </div>

             <div className="space-y-6 relative">
                <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-gray-100"></div>
                {activeWorkflow.steps.map((step, idx) => (
                  <div key={idx} className="relative flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-white border-2 border-brand-500 text-brand-700 flex items-center justify-center shrink-0 z-10 text-xs font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-800 text-sm mb-1">{step.title}</h5>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
             </div>
             
             <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
                <div className="flex items-center gap-2 text-brand-600 text-sm font-semibold cursor-default">
                  <CheckCircle2 className="w-4 h-4" />
                  Automated by n8n
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
