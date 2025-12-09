import React from 'react';
import { FileJson, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigateToLibrary: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToLibrary }) => {
  return (
    <footer id="download" className="bg-white py-20 border-t border-gray-100">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        
        <div className="mb-12">
          <h2 className="font-serif text-3xl font-bold text-gray-900 mb-4">Quà Tặng Đặc Biệt</h2>
          <p className="text-gray-600 mb-8">
            Bạn thấy n8n phức tạp? Đừng lo. Tôi đã đóng gói toàn bộ File Cấu Hình (JSON) của 7 Workflow trên.
          </p>
          
          <button 
            onClick={onNavigateToLibrary}
            className="group relative inline-flex items-center gap-3 bg-brand-700 text-white px-10 py-5 rounded-xl font-bold text-lg shadow-xl hover:bg-brand-800 transition-all hover:translate-y-[-2px]"
          >
            <FileJson className="w-6 h-6" />
            <span>Tải Trọn Bộ Template n8n (JSON)</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            
            <span className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] px-2 py-1 rounded-full animate-pulse">
              FREE
            </span>
          </button>
          
          <p className="mt-6 text-sm text-gray-400">
            Dành riêng cho độc giả của SheEcomAI.com
          </p>
        </div>

        <div className="border-t border-gray-100 pt-8">
          <p className="font-serif font-bold text-gray-900 text-lg mb-2">Mandy Vu</p>
          <p className="text-gray-500 text-sm">Copyright © 2025 SheEcomAI. All rights reserved.</p>
        </div>
        
      </div>
    </footer>
  );
};