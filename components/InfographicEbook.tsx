import React from 'react';
import { WORKFLOWS, CHECKLIST_DAYS } from '../constants';
import { ArrowLeft, Printer, Zap, CheckCircle2, TrendingUp, Cpu, Lightbulb, AlertTriangle, Layers, ArrowDown } from 'lucide-react';

interface InfographicEbookProps {
  onBack: () => void;
}

export const InfographicEbook: React.FC<InfographicEbookProps> = ({ onBack }) => {

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-slate-800 min-h-screen p-4 md:p-8 flex flex-col items-center font-sans antialiased text-slate-900">
      
      {/* Control Bar */}
      <div className="w-full max-w-[210mm] flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-xl print:hidden sticky top-4 z-50">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-600 hover:text-brand-700 font-bold transition-colors">
          <ArrowLeft className="w-5 h-5" /> Quay lại Web
        </button>
        <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 hidden sm:inline bg-slate-100 px-3 py-1 rounded-full">
                Print Settings: <strong>A4</strong> • Margins: <strong>None</strong> • Backgrounds: <strong>On</strong>
            </span>
            <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-brand-700 text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-brand-800 hover:shadow-lg transition-all"
            >
            <Printer className="w-5 h-5" /> In E-book (PDF)
            </button>
        </div>
      </div>

      {/* ================= PAGE 1: COVER ================= */}
      <div className="bg-[#1a1a1a] text-white w-full max-w-[210mm] aspect-[1/1.414] shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none mb-8 print:mb-0 print:break-after-page flex flex-col">
        {/* Abstract Background Art */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 translate-x-1/3 -translate-y-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 -translate-x-1/3 translate-y-1/4"></div>
        <div className="absolute top-1/2 left-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

        <div className="flex-1 p-12 flex flex-col relative z-10">
            {/* Top Bar */}
            <div className="flex justify-between items-end border-b border-white/20 pb-6 mb-12">
                <div>
                    <h3 className="text-brand-500 font-bold tracking-[0.4em] uppercase text-xs mb-2">The Automation Playbook</h3>
                    <div className="text-5xl font-black tracking-tighter leading-none">
                        SHE<span className="text-brand-500">ECOM</span>AI
                    </div>
                </div>
                <div className="text-right">
                    <div className="bg-white text-black text-xs font-bold px-3 py-1 uppercase tracking-widest inline-block mb-1">Vol. 01</div>
                    <div className="text-xs text-white/60">Professional Edition</div>
                </div>
            </div>

            {/* Main Title */}
            <div className="mb-12">
                <h1 className="font-serif text-7xl font-bold leading-[0.9] mb-8">
                    7 HỆ THỐNG <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">TỰ ĐỘNG HÓA</span> <br />
                    <span className="text-4xl font-light text-white/80 block mt-4">Cho Kinh Doanh Online</span>
                </h1>
                <div className="w-24 h-1.5 bg-brand-500 mb-8"></div>
                <p className="text-xl text-white/80 font-light max-w-md border-l-2 border-brand-500 pl-4">
                    "Bí mật giúp Shop Online tăng 300% hiệu suất và giải phóng chủ shop khỏi công việc tay chân."
                </p>
            </div>

            {/* Author Section with Image */}
            <div className="mt-auto flex items-end justify-between">
                <div className="relative">
                     <div className="w-48 h-64 bg-slate-800 rounded-lg overflow-hidden border-2 border-white/10 shadow-2xl rotate-3 transform origin-bottom-left">
                        <img 
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600"
                            className="w-full h-full object-cover object-top filter grayscale contrast-125"
                            alt="Mandy Portrait"
                        />
                     </div>
                     <div className="absolute bottom-4 -right-12 bg-brand-600 text-white p-4 shadow-xl backdrop-blur-md bg-opacity-90 min-w-[180px]">
                         <p className="text-xs uppercase tracking-widest font-bold opacity-70 mb-1">Author</p>
                         <p className="text-xl font-bold">Mandy Vu</p>
                         <p className="text-xs">Ecom Manager & Tech Lead</p>
                     </div>
                </div>
                
                <div className="text-right">
                     <div className="text-8xl font-black text-white/5 font-serif">2025</div>
                </div>
            </div>
        </div>
      </div>

      {/* ================= PAGE 2: INTRODUCTION ================= */}
      <div className="bg-white w-full max-w-[210mm] aspect-[1/1.414] shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none mb-8 print:mb-0 print:break-after-page flex flex-col p-12">
        <div className="flex items-center justify-between mb-12 border-b-2 border-black pb-4">
            <h2 className="text-4xl font-black uppercase tracking-tighter">Why Automation?</h2>
            <span className="text-6xl font-black text-gray-100">01</span>
        </div>

        <div className="grid grid-cols-2 gap-12 mb-16">
            <div>
                <h3 className="font-serif text-2xl font-bold mb-6 text-brand-700">Thực Tại 2025</h3>
                <p className="text-gray-600 mb-6 text-justify leading-relaxed">
                    Chi phí quảng cáo (Ads) ngày càng đắt đỏ. Nếu bạn chỉ dựa vào việc "đốt tiền" chạy quảng cáo mà không có hệ thống chăm sóc khách hàng và content tự động (SEO), lợi nhuận ròng sẽ mỏng như tờ giấy.
                </p>
                <div className="bg-red-50 border-l-4 border-red-500 p-4">
                    <p className="text-red-900 font-bold italic">"Làm việc 12 tiếng/ngày không phải là chăm chỉ, đó là thiếu quy trình."</p>
                </div>
            </div>
            <div>
                 <h3 className="font-serif text-2xl font-bold mb-6 text-brand-700">Tư Duy "Code Life"</h3>
                 <p className="text-gray-600 mb-6 text-justify leading-relaxed">
                    Bạn không cần biết code để có tư duy lập trình. "Code Life" nghĩa là: Nếu bạn phải làm một việc gì đó quá 3 lần, hãy tìm cách tự động hóa nó. n8n chính là công cụ giúp bạn hiện thực hóa điều đó miễn phí.
                 </p>
                 <ul className="space-y-2">
                     <li className="flex items-center gap-2 font-bold text-gray-800"><CheckCircle2 className="w-5 h-5 text-green-500"/> Giảm 90% tác vụ lặp lại</li>
                     <li className="flex items-center gap-2 font-bold text-gray-800"><CheckCircle2 className="w-5 h-5 text-green-500"/> Hoạt động 24/7 không nghỉ</li>
                 </ul>
            </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-none mb-12 relative overflow-hidden">
             <div className="relative z-10 flex justify-between items-center">
                 <div>
                     <h3 className="text-2xl font-bold mb-2">Công Cụ Chính (The Tech Stack)</h3>
                     <p className="text-slate-400">Đơn giản, Mạnh mẽ và Chi phí thấp.</p>
                 </div>
                 <div className="flex gap-4">
                     <div className="text-center">
                         <div className="w-12 h-12 bg-white/10 rounded flex items-center justify-center mb-1 mx-auto font-bold">n8n</div>
                         <div className="text-[10px] uppercase tracking-wider">Core</div>
                     </div>
                     <div className="text-center">
                         <div className="w-12 h-12 bg-white/10 rounded flex items-center justify-center mb-1 mx-auto font-bold">AI</div>
                         <div className="text-[10px] uppercase tracking-wider">Brain</div>
                     </div>
                 </div>
             </div>
             {/* Decor */}
             <Zap className="absolute -right-6 -bottom-6 w-32 h-32 text-white/5" />
        </div>

        <div className="mt-auto">
            <h3 className="font-bold text-lg uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Lộ Trình Triển Khai</h3>
            <div className="flex justify-between gap-2">
                {CHECKLIST_DAYS.map((day) => (
                    <div key={day.day} className="flex-1">
                        <div className="text-xs font-bold text-gray-400 mb-1">DAY {day.day}</div>
                        <div className="h-1 bg-brand-200 mb-2 relative">
                            <div className="absolute top-0 left-0 h-full bg-brand-600" style={{width: '100%'}}></div>
                        </div>
                        <p className="text-[10px] font-bold leading-tight">{day.task.split('(')[0]}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* ================= WORKFLOW DETAIL PAGES (1 Page Per Workflow for Detail) ================= */}
      {WORKFLOWS.slice(0, 7).map((wf, index) => (
        <div key={wf.id} className="bg-white w-full max-w-[210mm] aspect-[1/1.414] shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none mb-8 print:mb-0 print:break-after-page flex flex-col p-12">
            
            {/* Header */}
            <div className="flex justify-between items-start mb-8 border-b-4 border-brand-500 pb-4">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-slate-900 text-white flex items-center justify-center text-3xl font-bold">
                        #{wf.id}
                    </div>
                    <div>
                        <div className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-1">Automation Workflow</div>
                        <h2 className="text-4xl font-black text-slate-900 leading-tight uppercase">{wf.title}</h2>
                    </div>
                </div>
                <wf.icon className="w-16 h-16 text-slate-100" />
            </div>

            {/* Goal & ROI */}
            <div className="grid grid-cols-3 gap-6 mb-10">
                <div className="col-span-2 bg-slate-50 p-6 border-l-4 border-slate-900">
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><TrendingUp className="w-4 h-4"/> MỤC TIÊU (GOAL)</h4>
                    <p className="text-slate-700 leading-relaxed">{wf.goal}</p>
                </div>
                <div className="bg-brand-50 p-6 border-l-4 border-brand-500">
                    <h4 className="font-bold text-brand-900 mb-2 flex items-center gap-2"><Zap className="w-4 h-4"/> HIỆU QUẢ</h4>
                    <p className="text-brand-800 font-bold text-lg">{wf.detailedContent.roi}</p>
                </div>
            </div>

            {/* VISUAL FLOWCHART (CSS BASED) */}
            <div className="mb-10">
                <h3 className="font-bold text-lg uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Logic Flow (Luồng Xử Lý)</h3>
                <div className="flex flex-col gap-0 relative pl-4">
                    {/* Vertical Line */}
                    <div className="absolute left-[29px] top-4 bottom-4 w-0.5 bg-slate-200"></div>
                    
                    {wf.detailedContent.logic.map((step, i) => (
                        <div key={i} className="flex items-start gap-6 relative mb-6 last:mb-0 group">
                            {/* Node Circle */}
                            <div className="w-8 h-8 rounded-full bg-white border-4 border-slate-300 z-10 flex-shrink-0 group-hover:border-brand-500 transition-colors"></div>
                            
                            {/* Content Box */}
                            <div className="flex-1 bg-white border border-slate-200 p-4 shadow-sm rounded-lg group-hover:shadow-md group-hover:border-brand-200 transition-all">
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Step {i + 1}</div>
                                <p className="text-slate-800 font-medium text-sm">{step}</p>
                            </div>
                            
                            {/* Arrow for next step */}
                            {i < wf.detailedContent.logic.length - 1 && (
                                <ArrowDown className="absolute left-[21px] -bottom-5 w-4 h-4 text-slate-300" />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Tech Specs & Expert Tips */}
            <div className="grid grid-cols-2 gap-8 mt-auto">
                <div>
                     <h3 className="font-bold text-lg uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-slate-400"/> Technical Specs
                     </h3>
                     <div className="bg-slate-100 p-5 rounded text-sm text-slate-700">
                         <div className="mb-2"><span className="font-bold">Difficulty:</span> {wf.detailedContent.difficulty}</div>
                         <div className="mb-2"><span className="font-bold">Trigger:</span> {wf.trigger}</div>
                         <div>
                            <span className="font-bold block mb-1">Tools Required:</span>
                            <div className="flex gap-2 flex-wrap">
                                {wf.detailedContent.tools.map(tool => (
                                    <span key={tool} className="bg-white px-2 py-1 rounded border border-slate-200 text-xs font-mono">{tool}</span>
                                ))}
                            </div>
                         </div>
                     </div>
                </div>
                <div>
                     <h3 className="font-bold text-lg uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-brand-500"/> Mandy's Pro Tip
                     </h3>
                     <div className="bg-yellow-50 border border-yellow-200 p-5 rounded text-sm text-yellow-900 italic leading-relaxed relative">
                         <span className="absolute -top-3 -left-2 text-4xl text-yellow-300 font-serif">“</span>
                         {wf.detailedContent.proTip}
                     </div>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-4 border-t border-gray-100 flex justify-between text-xs text-gray-400 font-mono">
                <span>SHEECOMAI AUTOMATION PLAYBOOK</span>
                <span>PAGE {index + 3}</span>
            </div>
        </div>
      ))}

      {/* ================= BACK COVER ================= */}
      <div className="bg-[#1a1a1a] text-white w-full max-w-[210mm] aspect-[1/1.414] shadow-2xl overflow-hidden relative print:shadow-none print:w-full print:max-w-none flex flex-col justify-center items-center text-center p-12">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
            <div className="w-32 h-32 border-4 border-brand-600 rounded-full flex items-center justify-center mb-8 bg-black">
                <Zap className="w-16 h-16 text-brand-500 fill-current" />
            </div>
            
            <h2 className="text-4xl font-bold font-serif mb-6">Bạn Đã Sẵn Sàng?</h2>
            <p className="max-w-md text-gray-400 mb-12 leading-relaxed">
                Đừng để kiến thức này nằm yên trên giấy. Hãy truy cập Website để tải file JSON và import vào n8n ngay hôm nay.
            </p>

            <div className="bg-white text-black px-10 py-4 font-bold text-2xl tracking-widest uppercase mb-16">
                SheEcomAI.com
            </div>

            <div className="border-t border-white/20 pt-8 w-full max-w-xs mx-auto">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Connect with Mandy</p>
                <div className="flex justify-center gap-4 text-sm font-bold">
                    <span>Facebook</span>
                    <span>•</span>
                    <span>Community</span>
                    <span>•</span>
                    <span>Youtube</span>
                </div>
            </div>
      </div>

    </div>
  );
};