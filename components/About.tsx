import React from 'react';
import { BatteryWarning, Zap, Users } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-6">Lời Mở Đầu</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Chào bạn, người phụ nữ tham vọng! Nếu bạn đang đọc những dòng này, tôi đoán bạn đang ở một trong hai trạng thái:
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-red-50 p-8 rounded-2xl border border-red-100 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6">
              <BatteryWarning className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">Quá Tải (Overloaded)</h3>
            <p className="text-gray-600">Bạn làm Content, chạy Ads, chốt đơn, đóng hàng... và cảm thấy 24 giờ là không đủ.</p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center mb-6">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">Bế Tắc (Stuck)</h3>
            <p className="text-gray-600">Bạn biết mình cần làm Social, cần viết Blog để có khách, nhưng không biết bắt đầu từ đâu và không có tiền thuê nhân sự.</p>
          </div>
        </div>

        <div className="bg-brand-700 text-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Zap className="w-64 h-64 text-white" />
          </div>
          <div className="relative z-10">
            <h3 className="font-serif text-2xl font-bold mb-4">Vì sao bạn cần n8n ngay bây giờ?</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="leading-relaxed opacity-90">
                  Thời đại 2025–2026, AI và Automation không còn là "xu hướng xa xỉ" — mà là “kỹ năng sinh tồn”.
                </p>
                <p className="leading-relaxed opacity-90">
                  Một người biết dùng Automation có thể làm việc bằng 10 người thường. Đừng làm việc chăm chỉ hơn, hãy làm việc thông minh hơn.
                </p>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</div>
                  <span>Miễn phí & Mã nguồn mở (Self-host).</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</div>
                  <span>Mạnh mẽ hơn Zapier, xử lý logic phức tạp.</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">✓</div>
                  <span>Kết nối mọi thứ: WordPress, Shopee, AI...</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
