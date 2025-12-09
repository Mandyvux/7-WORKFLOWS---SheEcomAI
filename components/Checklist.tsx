import React from 'react';
import { CHECKLIST_DAYS } from '../constants';

export const Checklist: React.FC = () => {
  return (
    <section className="py-20 bg-brand-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row gap-12">
          
          <div className="md:w-1/3">
             <h2 className="font-serif text-4xl font-bold mb-6 text-brand-100">Lộ Trình 7 Ngày</h2>
             <p className="text-brand-200 mb-8 leading-relaxed">
               Đừng làm hết một lúc. Hãy đi từng bước theo lộ trình này để xây dựng "Cỗ máy in tiền" của riêng bạn.
             </p>
             <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                <h4 className="font-bold text-lg mb-2 text-brand-100">Kết quả sau 7 ngày</h4>
                <ul className="space-y-2 text-sm text-brand-50">
                   <li>• Tiết kiệm 70% thời gian vận hành</li>
                   <li>• Traffic miễn phí bền vững</li>
                   <li>• Tự do thời gian cho gia đình</li>
                </ul>
             </div>
          </div>

          <div className="md:w-2/3">
             <div className="space-y-3">
                {CHECKLIST_DAYS.map((item) => (
                   <div key={item.day} className="flex gap-4 p-4 rounded-lg bg-brand-800/50 border border-brand-700 hover:bg-brand-800 transition-colors">
                      <div className="flex-shrink-0 w-12 h-12 bg-brand-700 rounded-lg flex items-col flex-col items-center justify-center text-center">
                         <span className="text-[10px] uppercase font-bold opacity-70">Day</span>
                         <span className="text-xl font-bold leading-none">{item.day}</span>
                      </div>
                      <div>
                         <h4 className="font-bold text-white text-lg">{item.task}</h4>
                         <p className="text-brand-300 text-sm">Kết quả: {item.result}</p>
                      </div>
                   </div>
                ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
