import React from 'react';
import { Download, ChevronDown, TrendingUp, Zap, FileText } from 'lucide-react';

interface HeroProps {
  onNavigateToLibrary: () => void;
  onNavigateToEbook: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigateToLibrary, onNavigateToEbook }) => {
  return (
    <div className="relative bg-[#fdf6f0] min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6">
      
      {/* Background Texture/Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=2000" 
          alt="Clean workspace background" 
          className="w-full h-full object-cover opacity-[0.05]" 
          loading="eager"
          // @ts-ignore - fetchPriority is valid in modern browsers/React 19 but might not be in standard types yet
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/20 via-transparent to-brand-100/40"></div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-12 lg:py-0">
        
        {/* Left: Text Content */}
        <div className="text-center lg:text-left space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-100 text-brand-700 font-semibold text-xs tracking-wide mb-2 shadow-sm animate-fade-in-up">
            <Zap className="w-3 h-3 fill-current" /> FREE E-BOOK DOWNLOAD
          </div>
          
          <h1 className="font-serif text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
            7 Hệ Thống <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 to-brand-500">Tự Động Hóa</span>
          </h1>
          
          <h2 className="text-xl lg:text-2xl text-gray-600 font-light max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Giúp Shop Online <strong className="font-semibold text-gray-900">Tăng 3X Năng Suất</strong> & Doanh Thu Trong 30 Ngày.
          </h2>

          <p className="text-gray-500 italic border-l-4 border-brand-400 pl-4 py-2 mx-auto lg:mx-0 max-w-md bg-white/40 backdrop-blur-sm rounded-r-lg">
            "Bí mật 'Code Life' của Ecom Manager 10 năm kinh nghiệm: Làm ít hơn, Kiếm nhiều hơn, Sống trọn vẹn hơn."
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <button 
              onClick={onNavigateToEbook}
              className="group flex items-center justify-center gap-2 bg-brand-700 text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-brand-700/20 hover:bg-brand-800 transition-all hover:scale-105 active:scale-95"
            >
              <FileText className="w-5 h-5" />
              Tải E-book (PDF)
            </button>
            <button 
              onClick={onNavigateToLibrary}
              className="flex items-center justify-center gap-2 bg-white text-brand-700 border-2 border-brand-100 px-8 py-4 rounded-full font-bold hover:bg-brand-50 hover:border-brand-200 transition-all shadow-md"
            >
              <Download className="w-5 h-5" />
              Tải Bộ Template JSON
            </button>
          </div>
          
          <p className="text-xs text-gray-400 font-medium tracking-wider pt-4">
            AUTHOR: MANDY - SHEECOMAI.COM
          </p>
        </div>

        {/* Right: Book Visual */}
        <div className="relative flex justify-center lg:justify-end py-10 lg:py-0 perspective-1000">
          <div className="relative w-72 sm:w-80 aspect-[2/3] bg-white rounded-r-2xl rounded-l-md shadow-2xl transform rotate-[-6deg] hover:rotate-0 transition-transform duration-500 border border-gray-100 flex flex-col overflow-hidden group">
            {/* Spine effect */}
            <div className="absolute left-0 top-0 bottom-0 w-3 sm:w-4 bg-gradient-to-r from-gray-300 to-gray-100 z-20 shadow-inner"></div>
            
            {/* Cover Content */}
            <div className="flex-1 bg-[#fffbf7] p-6 flex flex-col relative pl-7 sm:pl-8">
              {/* Abstract decorative shape */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-brand-200/50 to-transparent rounded-bl-full"></div>
              
              <div className="mt-8 mb-4 relative z-10">
                 <h3 className="text-brand-700 font-bold tracking-[0.2em] text-[10px] mb-1 uppercase">SheEcomAI Series</h3>
                 <div className="h-0.5 w-12 bg-brand-700"></div>
              </div>

              <h1 className="font-serif text-3xl font-bold text-gray-900 leading-tight mb-4 relative z-10">
                Tự Do <br/>
                <span className="text-brand-700">Tài Chính</span> <br/>
                Với Ecommerce <br/>
                & Automation.
              </h1>
              
              {/* Hero Image on Book - UPDATED */}
              <div className="mt-auto relative group-hover:scale-105 transition-transform duration-700 ease-out rounded-lg overflow-hidden shadow-md">
                <div className="absolute inset-0 bg-brand-900/10 mix-blend-multiply z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                  alt="Mandy - SheEcomAI Founder" 
                  className="w-full h-48 object-cover object-top filter contrast-110"
                  loading="eager"
                  // @ts-ignore
                  fetchPriority="high"
                />
                
                {/* Floating Success Badge on Book Cover */}
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-2.5 rounded-lg shadow-lg border border-brand-100 flex items-center gap-3 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-500 z-20">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                        <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">Revenue Growth</p>
                        <p className="text-xs font-bold text-gray-900">+315% in 30 Days</p>
                    </div>
                </div>

                <div className="absolute top-2 right-2 bg-brand-700 text-white px-2 py-0.5 rounded text-[10px] font-bold shadow-sm z-20">
                   n8n Edition
                </div>
              </div>
              
              <p className="text-[10px] text-gray-400 mt-4 font-medium text-center uppercase tracking-wide">Mandy Vu • Ecom Manager</p>
            </div>
          </div>
          
          {/* Shadow/Reflection */}
          <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-56 h-4 bg-black/20 blur-xl rounded-[100%]"></div>
          
          {/* Decorative floating elements behind book */}
          <div className="absolute top-20 -right-8 w-16 h-16 bg-white rounded-2xl shadow-lg border border-brand-100 flex items-center justify-center animate-bounce duration-[3000ms]">
              <Zap className="w-8 h-8 text-brand-500 fill-current" />
          </div>
        </div>
      </div>
    </div>
  );
};