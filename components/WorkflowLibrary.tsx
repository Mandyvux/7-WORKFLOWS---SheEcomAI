import React, { useState, useMemo } from 'react';
import { WORKFLOWS } from '../constants';
import { GoogleGenAI } from "@google/genai";
import { ArrowLeft, Download, Copy, Check, Layers, Info, Terminal, ClipboardCopy, FileJson, Grid, ChevronDown, ChevronUp, Target, Zap, ListOrdered, Sparkles, Loader2, TrendingUp, Lightbulb, Wrench, Search, Filter, X } from 'lucide-react';

interface WorkflowLibraryProps {
  onBack: () => void;
}

// Helper hook for JSON syntax highlighting
const useSyntaxHighlight = (json: string) => {
  return useMemo(() => {
    if (!json) return '';
    // Basic HTML escaping
    const htmlSafe = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    
    // Regex to tokenise JSON
    // Captures: Strings (including keys), Booleans, Nulls, Numbers, Punctuation ([ ] { } , : )
    return htmlSafe.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?|[\[\]{},:])/g,
      (match) => {
        let cls = 'text-[#b5cea8]'; // Default to number (Light Green)
        
        if (/^"/.test(match)) {
          // It's a string or a key
          if (/"\s*:$/.test(match)) {
            // It's a key (ends with a colon)
            const colonIndex = match.lastIndexOf(':');
            if (colonIndex !== -1) {
                const keyPart = match.substring(0, colonIndex);
                const colonPart = match.substring(colonIndex);
                // Render key in blue (#9cdcfe), colon in Gold (#ffd700) to match other punctuation for structure
                return `<span class="text-[#9cdcfe]">${keyPart}</span><span class="text-[#ffd700]">${colonPart}</span>`;
            }
            // Fallback if regex match is weird
            return `<span class="text-[#9cdcfe]">${match}</span>`;
          } else {
            cls = 'text-[#ce9178]'; // String (Orange/Red)
          }
        } else if (/true|false/.test(match)) {
          cls = 'text-[#569cd6]'; // Boolean (Blue)
        } else if (/null/.test(match)) {
          cls = 'text-[#569cd6]'; // Null
        } else if (/[\[\]{},:]/.test(match)) {
          cls = 'text-[#ffd700]'; // Punctuation (Gold) including colons
        }
        
        return `<span class="${cls}">${match}</span>`;
      }
    );
  }, [json]);
};

// Internal CodeBlock Component
const CodeBlock: React.FC<{ code: string; onCopy: () => void; isCopied?: boolean }> = ({ code, onCopy, isCopied }) => {
    const highlightedCode = useSyntaxHighlight(code);
    const lineCount = code.split('\n').length;
    const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1).join('\n');

    return (
        <div 
          className="bg-[#1e1e1e] rounded-lg overflow-hidden relative border border-slate-800 shadow-inner group-hover:border-slate-600 transition-colors my-4" 
          role="region" 
          aria-label="JSON Configuration Code Block"
        >
            {/* Code Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-[#333]">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3 h-3 text-slate-400" aria-hidden="true" />
                  <span className="text-xs text-slate-300 font-mono">workflow.json</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">{(code.length / 1024).toFixed(2)} KB</span>
            </div>
            
            {/* Code Content */}
            <div 
              className="relative flex max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-[#1e1e1e]" 
              tabIndex={0} 
              aria-label="Code Editor. Use arrow keys to navigate code content."
            >
                {/* Line Numbers Gutter */}
                {/* aria-hidden="true" prevents screen readers from announcing line numbers which can be confusing */}
                <div 
                  className="bg-[#1e1e1e] text-slate-400 text-right pr-4 pl-3 select-none border-r border-[#333] py-4 font-mono text-sm leading-6 sticky left-0 z-10 min-w-[3.5rem]"
                  aria-hidden="true"
                >
                    <pre>{lineNumbers}</pre>
                </div>

                {/* Highlighted Code */}
                <pre 
                    className="flex-1 font-mono text-sm text-[#d4d4d4] overflow-x-auto p-4 leading-6 whitespace-pre focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset"
                    dangerouslySetInnerHTML={{ __html: highlightedCode }} 
                />
            </div>
            
            {/* Floating Copy Button */}
            <div className="absolute bottom-4 right-6 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity z-20">
                <button 
                    onClick={(e) => { e.stopPropagation(); onCopy(); }}
                    className={`bg-brand-600/90 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded shadow hover:bg-brand-500 focus:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-white flex items-center gap-1 border border-brand-500 font-medium tracking-wide transition-all ${isCopied ? 'bg-green-600 border-green-600' : ''}`}
                    aria-label={isCopied ? "Copied code successfully" : "Copy JSON code to clipboard"}
                    aria-live="polite"
                    title={isCopied ? "Copied!" : "Copy code"}
                >
                    {isCopied ? <Check className="w-3 h-3" aria-hidden="true" /> : <ClipboardCopy className="w-3 h-3" aria-hidden="true" />}
                    {isCopied ? 'Copied' : 'Copy'}
                </button>
            </div>
        </div>
    );
};

export const WorkflowLibrary: React.FC<WorkflowLibraryProps> = ({ onBack }) => {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const [generatingId, setGeneratingId] = useState<number | null>(null);
  const [generatedThumbnails, setGeneratedThumbnails] = useState<Record<number, string>>({});
  
  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedTool, setSelectedTool] = useState<string>('All');

  // Derive unique tools list
  const uniqueTools = useMemo(() => {
    const tools = new Set<string>();
    WORKFLOWS.forEach(wf => {
        if (wf.detailedContent && wf.detailedContent.tools) {
            wf.detailedContent.tools.forEach(t => tools.add(t));
        }
    });
    return Array.from(tools).sort();
  }, []);

  // Filter Logic
  const filteredWorkflows = useMemo(() => {
    return WORKFLOWS.filter(wf => {
        const matchesSearch = 
            wf.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            wf.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesDifficulty = selectedDifficulty === 'All' || 
            (wf.detailedContent && wf.detailedContent.difficulty === selectedDifficulty);
        
        const matchesTool = selectedTool === 'All' || 
            (wf.detailedContent && wf.detailedContent.tools.includes(selectedTool));
        
        return matchesSearch && matchesDifficulty && matchesTool;
    });
  }, [searchQuery, selectedDifficulty, selectedTool]);

  const handleCopy = (json: string, id: number) => {
    navigator.clipboard.writeText(json);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (json: string, filename: string) => {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadImage = (id: number) => {
    const imageUri = generatedThumbnails[id];
    if (!imageUri) return;
    
    const link = document.createElement("a");
    link.href = imageUri;
    link.download = `sheecomai-workflow-${id}-thumbnail.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGenerateThumbnail = async (wf: typeof WORKFLOWS[0]) => {
    if (generatingId === wf.id) return;
    
    setGeneratingId(wf.id);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const prompt = `A modern, premium, isometric 3D illustration for a tech dashboard card representing the automation workflow: "${wf.title}". 
      The workflow goal is: "${wf.goal}". 
      Context: E-commerce business, efficiency, AI technology. 
      Style: clean, minimalist, soft lighting, 3d render, high resolution. 
      Color Palette: Use the brand color Orange/Brown (#C27835) as the primary accent color, mixed with professional slate grays and white background.
      Composition: Wide 16:9 aspect ratio, centered object, plenty of negative space.
      No text, no letters, just visual abstraction of the process.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: prompt }] },
      });

      let imageUrl = null;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
           if (part.inlineData) {
               imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
               break;
           }
      }
      
      if (imageUrl) {
        setGeneratedThumbnails(prev => ({ ...prev, [wf.id]: imageUrl }));
      } else {
        console.error("No image generated");
      }
    } catch (error) {
      console.error("Error generating thumbnail:", error);
      alert("Failed to generate thumbnail. Please ensure your API Key is configured.");
    } finally {
      setGeneratingId(null);
    }
  };

  const toggleWorkflow = (id: number) => {
    setExpandedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-brand-900 text-white py-12 px-4 sm:px-6 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-brand-200 hover:text-white transition-colors mb-6 font-medium group focus:outline-none focus:underline"
            aria-label="Go back to landing page"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Quay lại trang chủ
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm shadow-inner">
                    <Layers className="w-8 h-8 text-brand-100" />
                 </div>
                 <h1 className="font-serif text-3xl md:text-4xl font-bold">Thư Viện Workflow n8n</h1>
              </div>
              <p className="text-brand-200 text-lg max-w-2xl">
                Tải xuống các file JSON cấu hình sẵn. Import vào n8n của bạn và bắt đầu tự động hóa ngay lập tức.
              </p>
            </div>
            
            <div className="hidden md:block">
               <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/10">
                  <p className="text-xs text-brand-200 uppercase tracking-widest font-bold mb-1">Total Workflows</p>
                  <p className="text-3xl font-bold">{WORKFLOWS.length}</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4 sm:px-6 -mt-8 relative z-20">
        
        {/* User Guide Card */}
        <div className="bg-white border border-brand-100 rounded-xl p-8 mb-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-bl-full -mr-8 -mt-8"></div>
          <h3 className="font-bold text-gray-900 text-xl mb-6 flex items-center gap-2 relative z-10">
            <Info className="w-6 h-6 text-brand-600"/> 
            Hướng dẫn Import vào n8n
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
             {/* Step 1 */}
             <div className="group">
                <div className="flex items-center gap-3 mb-3">
                   <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold shadow-sm group-hover:scale-110 transition-transform">1</div>
                   <h4 className="font-bold text-gray-800">Copy Code</h4>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed pl-13">
                   Nhấn nút <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-gray-100 border border-gray-300 text-xs font-semibold text-gray-700 mx-1"><Copy className="w-3 h-3 mr-1"/> Copy JSON</span> ở workflow bạn muốn bên dưới.
                </p>
             </div>

             {/* Step 2 */}
             <div className="group">
                <div className="flex items-center gap-3 mb-3">
                   <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold shadow-sm group-hover:scale-110 transition-transform">2</div>
                   <h4 className="font-bold text-gray-800">Mở n8n Editor</h4>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed pl-13">
                   Truy cập n8n của bạn, tạo một <strong>Workflow mới</strong>. Nhấp chuột vào vùng trống trên màn hình (Canvas).
                </p>
             </div>

             {/* Step 3 */}
             <div className="group">
                <div className="flex items-center gap-3 mb-3">
                   <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold shadow-sm group-hover:scale-110 transition-transform">3</div>
                   <h4 className="font-bold text-gray-800">Paste (Dán)</h4>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed pl-13">
                   Nhấn tổ hợp phím <code className="bg-gray-800 text-white px-1.5 py-0.5 rounded text-xs mx-1">Ctrl + V</code> (hoặc Cmd + V trên Mac). Các node sẽ hiện ra ngay lập tức!
                </p>
             </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Tìm kiếm workflow..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4" />
                    </button>
                )}
                </div>
                
                {/* Filters */}
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                {/* Difficulty Dropdown */}
                <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select 
                        value={selectedDifficulty} 
                        onChange={(e) => setSelectedDifficulty(e.target.value)}
                        className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg bg-white text-sm text-gray-700 focus:ring-2 focus:ring-brand-500 outline-none appearance-none cursor-pointer hover:bg-gray-50 transition-colors min-w-[140px]"
                    >
                        <option value="All">Độ khó: Tất cả</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>

                {/* Tools Dropdown */}
                <div className="relative">
                     <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                        value={selectedTool}
                        onChange={(e) => setSelectedTool(e.target.value)}
                        className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg bg-white text-sm text-gray-700 focus:ring-2 focus:ring-brand-500 outline-none appearance-none cursor-pointer hover:bg-gray-50 transition-colors max-w-[200px]"
                    >
                        <option value="All">Công cụ: Tất cả</option>
                        {uniqueTools.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>
                </div>
            </div>
        </div>

        {/* Templates Section Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-white border border-gray-200 rounded-lg text-brand-700 shadow-sm">
                    <Grid className="w-5 h-5" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Danh Sách Template</h2>
                    <p className="text-slate-500 text-sm">Hiển thị {filteredWorkflows.length} workflow phù hợp.</p>
                </div>
            </div>
        </div>

        {/* Workflow List Section */}
        {filteredWorkflows.length > 0 ? (
          <div className="space-y-6">
            {filteredWorkflows.map((wf) => {
              const isExpanded = expandedIds.includes(wf.id);
              return (
                <div key={wf.id} className={`bg-white rounded-xl shadow-md border overflow-hidden transition-all duration-300 ${isExpanded ? 'border-brand-200 ring-1 ring-brand-200' : 'border-slate-200 hover:shadow-lg'}`}>
                  
                  {/* Banner Image - Clickable Toggle */}
                  <div 
                    onClick={() => toggleWorkflow(wf.id)}
                    className="h-40 w-full overflow-hidden relative border-b border-gray-100 group cursor-pointer"
                    role="button"
                    aria-expanded={isExpanded}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleWorkflow(wf.id);
                      }
                    }}
                  >
                    <img 
                      src={generatedThumbnails[wf.id] || wf.imageUrl} 
                      alt={wf.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent"></div>
                    
                    {/* Workflow Title and Icon */}
                    <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                      <div className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-lg bg-white/20 backdrop-blur-md border border-white/20 shadow-sm flex items-center justify-center shrink-0">
                            <wf.icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-white font-bold text-xl shadow-black/50 drop-shadow-md">
                              {wf.title}
                          </h3>
                      </div>
                      <div className="text-white/80 group-hover:text-white transition-colors bg-black/20 p-2 rounded-full backdrop-blur-sm">
                          {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 md:p-8">
                    {/* Summary Section (Always Visible) */}
                    <div 
                        className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2 cursor-pointer group/summary focus:outline-none" 
                        onClick={() => toggleWorkflow(wf.id)}
                        role="button"
                        aria-expanded={isExpanded}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleWorkflow(wf.id);
                          }
                        }}
                    >
                      <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Workflow #{wf.id}</span>
                            <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-green-100">VERIFIED</span>
                            {/* Visual Use Case Badge */}
                            <div className="flex items-center gap-1 text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full border border-slate-200">
                                <wf.icon className="w-3 h-3" />
                                <span>Automation</span>
                            </div>
                          </div>
                          <h2 className="text-xl font-bold text-gray-900 group-hover/summary:text-brand-700 transition-colors flex items-center gap-2">
                            {wf.shortDesc}
                          </h2>
                      </div>
                      
                      <span className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1 self-start md:self-center bg-brand-50 px-3 py-1.5 rounded-full transition-colors">
                          {isExpanded ? 'Hide Details' : 'View Details'} {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                      
                    </div>

                    {/* Expanded Content with Smooth Grid Transition */}
                    <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <div className="overflow-hidden">
                        <div className={`mt-6 space-y-8 pb-2 border-t border-gray-50 pt-6 transition-opacity duration-500 delay-100 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
                          
                          {/* New Section: Goal, Trigger, ROI & Specs */}
                          <div className="grid md:grid-cols-2 gap-6">
                              {/* Left Column: Goal & ROI */}
                              <div className="bg-amber-50 p-5 rounded-xl border border-amber-100 flex flex-col">
                                  <h4 className="font-bold text-amber-800 text-sm mb-3 flex items-center gap-2">
                                      <Target className="w-4 h-4" /> MỤC TIÊU & HIỆU QUẢ
                                  </h4>
                                  <p className="text-amber-900 text-sm leading-relaxed mb-4 flex-1">{wf.goal}</p>
                                  <div className="flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full w-fit">
                                      <TrendingUp className="w-3 h-3"/> ROI: {wf.detailedContent.roi}
                                  </div>
                              </div>

                              {/* Right Column: Trigger & Tools */}
                              <div className="bg-blue-50 p-5 rounded-xl border border-blue-100 flex flex-col">
                                  <h4 className="font-bold text-blue-800 text-sm mb-3 flex items-center gap-2">
                                      <Zap className="w-4 h-4" /> KÍCH HOẠT (TRIGGER)
                                  </h4>
                                  <p className="text-blue-900 text-sm leading-relaxed mb-4">{wf.trigger}</p>
                                  
                                  <div className="mt-auto pt-4 border-t border-blue-200/60">
                                      <h4 className="font-bold text-blue-800 text-xs mb-2 flex items-center gap-2">
                                          <Wrench className="w-3 h-3" /> CÔNG CỤ
                                      </h4>
                                      <div className="flex flex-wrap gap-2">
                                          {wf.detailedContent.tools.map(tool => (
                                              <span key={tool} className="text-xs bg-white border border-blue-200 px-2 py-1 rounded font-mono text-blue-700">{tool}</span>
                                          ))}
                                      </div>
                                  </div>
                              </div>
                          </div>

                          {/* Logic Flow List */}
                          <div>
                            <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                              <ListOrdered className="w-4 h-4 text-gray-500" /> QUY TRÌNH LOGIC (STEP-BY-STEP)
                            </h4>
                            <div className="space-y-3 pl-2">
                              {wf.detailedContent.logic.map((step, idx) => (
                                <div key={idx} className="flex gap-3 text-sm group">
                                  <div className="min-w-[1.5rem] h-6 flex items-center justify-center rounded bg-brand-50 text-brand-700 font-bold text-xs border border-brand-100 group-hover:bg-brand-100 transition-colors">
                                    {idx + 1}
                                  </div>
                                  <div className="text-gray-700">
                                    {step}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Pro Tip */}
                          <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg flex gap-3">
                              <Lightbulb className="w-5 h-5 text-indigo-500 shrink-0" />
                              <div>
                                  <h4 className="font-bold text-indigo-800 text-xs uppercase mb-1">Mandy's Pro Tip</h4>
                                  <p className="text-indigo-900 text-sm italic">"{wf.detailedContent.proTip}"</p>
                              </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-100">
                            <button
                                onClick={() => handleCopy(wf.jsonTemplate, wf.id)}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                                  copiedId === wf.id
                                      ? 'bg-green-600 border-green-600 text-white focus:ring-green-500'
                                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 focus:ring-brand-500'
                                }`}
                                aria-label={copiedId === wf.id ? "Copied successfully" : `Copy JSON for workflow ${wf.id}`}
                            >
                                {copiedId === wf.id ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                                {copiedId === wf.id ? 'Đã Copy' : 'Copy JSON'}
                            </button>
                            <button
                                onClick={() => handleDownload(wf.jsonTemplate, `sheecomai-workflow-${wf.id}`)}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500"
                                aria-label={`Download JSON for workflow ${wf.id}`}
                            >
                                <Download className="w-4 h-4" aria-hidden="true" />
                                Download JSON
                            </button>
                            <button
                                onClick={() => generatedThumbnails[wf.id] ? handleDownloadImage(wf.id) : handleGenerateThumbnail(wf)}
                                disabled={generatingId === wf.id}
                                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                                  generatedThumbnails[wf.id]
                                    ? 'bg-purple-600 border-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500'
                                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 focus:ring-brand-500'
                                }`}
                                aria-label={generatedThumbnails[wf.id] ? "Save generated thumbnail" : "Generate AI thumbnail"}
                            >
                                {generatingId === wf.id ? <Loader2 className="w-4 h-4 animate-spin" /> : generatedThumbnails[wf.id] ? <Download className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                                {generatingId === wf.id ? 'Creating...' : generatedThumbnails[wf.id] ? 'Save Image' : 'Create AI Thumbnail'}
                            </button>
                          </div>

                          {/* Code Block Section */}
                          <div className="bg-[#1e1e1e] border border-slate-800 rounded-lg p-6">
                            <div className="mb-2 flex items-center gap-2">
                                <Terminal className="w-3 h-3 text-slate-500" />
                                <span className="text-xs font-mono text-slate-500 font-bold uppercase">Configuration Preview</span>
                            </div>
                            <CodeBlock 
                                code={wf.jsonTemplate} 
                                onCopy={() => handleCopy(wf.jsonTemplate, wf.id)}
                                isCopied={copiedId === wf.id}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-4">
               <Search className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Không tìm thấy workflow nào</h3>
            <p className="text-gray-500">Hãy thử thay đổi từ khóa hoặc bộ lọc của bạn.</p>
            <button 
              onClick={() => {
                  setSearchQuery('');
                  setSelectedDifficulty('All');
                  setSelectedTool('All');
              }}
              className="mt-4 text-brand-600 font-medium hover:underline"
            >
                Xóa bộ lọc
            </button>
          </div>
        )}

      </div>
    </div>
  );
};