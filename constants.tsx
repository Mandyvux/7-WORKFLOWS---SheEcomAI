import { Search, PenTool, Globe, Share2, Video, Activity, Mail, MessageCircle, TrendingDown, PieChart } from 'lucide-react';
import { Workflow, AI_Prompt, DayPlan } from './types';

// Helper to generate a realistic n8n JSON structure
const createN8nJson = (name: string, nodes: string[]) => {
  let xPos = 250;
  const nodeObjects = nodes.map((n, i) => {
    let type = "n8n-nodes-base.noOp";
    let params: any = {};
    const lower = n.toLowerCase();

    // Mapping logic for realistic n8n nodes
    if (lower.includes('cron') || lower.includes('trigger') || lower.includes('48h') || lower.includes('time') || lower.includes('daily') || lower.includes('schedule')) {
      type = "n8n-nodes-base.cron";
      params = { 
        "triggerTimes": { "item": [ { "mode": "everyDay", "hour": 9 } ] } 
      };
    } else if (lower.includes('webhook') || lower.includes('form') || lower.includes('review')) {
      type = "n8n-nodes-base.webhook";
      params = { 
        "httpMethod": "POST", 
        "path": "webhook-path", 
        "responseMode": "onReceived" 
      };
    } else if (lower.includes('openai') || lower.includes('chatgpt') || lower.includes('ai') || lower.includes('writer') || lower.includes('sentiment') || lower.includes('analysis')) {
      type = "n8n-nodes-base.openAi";
      params = { 
        "resource": "chat", 
        "operation": "create", 
        "model": "gpt-4-turbo", 
        "prompt": "={{$json.content}}",
        "options": { "temperature": 0.7 }
      };
    } else if (lower.includes('dall-e') || lower.includes('image gen')) {
      type = "n8n-nodes-base.openAi";
      params = { 
        "resource": "image", 
        "operation": "generate", 
        "prompt": "={{$json.title}}",
        "n": 1,
        "size": "1024x1024"
      };
    } else if (lower.includes('sheet') || lower.includes('database')) {
      type = "n8n-nodes-base.googleSheets";
      params = { 
        "operation": "append", 
        "sheetId": { "__rl": true, "value": "your_sheet_id", "mode": "list" }, 
        "range": "A:E", 
        "options": {} 
      };
    } else if (lower.includes('telegram')) {
      type = "n8n-nodes-base.telegram";
      params = { 
        "operation": "sendMessage", 
        "chatId": "@my_channel", 
        "text": "New Alert: {{$json.title}}",
        "additionalFields": { "parse_mode": "HTML" }
      };
    } else if (lower.includes('mail') || lower.includes('sendgrid') || lower.includes('gmail')) {
      type = "n8n-nodes-base.gmail";
      params = { 
        "operation": "send", 
        "to": "customer@example.com", 
        "subject": "Notification", 
        "message": "Content here...", 
        "notice": "Configure credentials in n8n"
      };
    } else if (lower.includes('http') || lower.includes('api') || lower.includes('request') || lower.includes('search') || lower.includes('scrape')) {
      type = "n8n-nodes-base.httpRequest";
      params = { 
        "url": "https://api.target.com/v1/data", 
        "method": "GET", 
        "authentication": "headerAuth" 
      };
    } else if (lower.includes('wordpress') || lower.includes('wp')) {
      type = "n8n-nodes-base.wordpress";
      params = { 
        "operation": "create", 
        "title": "={{$json.title}}", 
        "content": "={{$json.content}}", 
        "additionalFields": { "status": "publish" }
      };
    } else if (lower.includes('facebook') || lower.includes('social')) {
      type = "n8n-nodes-base.facebook";
      params = {
        "operation": "create",
        "resource": "post",
        "message": "={{$json.caption}}"
      };
    } else if (lower.includes('drive') || lower.includes('upload')) {
       type = "n8n-nodes-base.googleDrive";
       params = { "operation": "upload", "fileId": "={{$json.fileId}}" };
    } else if (lower.includes('if') || lower.includes('condition') || lower.includes('filter')) {
      type = "n8n-nodes-base.if";
      params = { "conditions": { "boolean": [ { "value1": "={{$json.value}}", "value2": true } ] } };
    } else if (lower.includes('html') || lower.includes('extract')) {
      type = "n8n-nodes-base.htmlExtract";
      params = { "sourceData": "={{$json.data}}", "extractionValues": { "values": [ { "key": "price", "cssSelector": ".price" } ] } };
    }

    const node = {
      "parameters": params,
      "name": n,
      "type": type,
      "typeVersion": 1,
      "position": [ xPos, 300 ]
    };
    
    xPos += 300; // Increment position for next node
    return node;
  });

  // Create linear connections
  const connections: any = {};
  for(let i = 0; i < nodeObjects.length - 1; i++) {
    connections[nodeObjects[i].name] = {
      "main": [
        [
          {
            "node": nodeObjects[i+1].name,
            "type": "main",
            "index": 0
          }
        ]
      ]
    };
  }

  return JSON.stringify({
    "name": name,
    "nodes": nodeObjects,
    "connections": connections,
    "settings": { "executionOrder": "v1" },
    "createdAt": new Date().toISOString(),
    "updatedAt": new Date().toISOString()
  }, null, 2);
};

export const WORKFLOWS: Workflow[] = [
  {
    id: 1,
    title: "Keyword Research & Briefing",
    shortDesc: "Nghiên cứu từ khóa & Brief",
    icon: Search,
    goal: "Tự động tìm kiếm ý tưởng bài viết mới và lập dàn ý chuẩn SEO mà không cần tốn công sức research thủ công.",
    trigger: "Cron: Chạy định kỳ 2:00 sáng hàng ngày.",
    steps: [
      { title: "Trigger", description: "Kích hoạt theo lịch." },
      { title: "Search API", description: "Quét Google Suggest/Trends." },
      { title: "OpenAI Analysis", description: "Lọc từ khóa tiềm năng." },
      { title: "OpenAI Brief", description: "Viết dàn ý chi tiết." },
      { title: "Sheets/Notion", description: "Lưu trữ để writer viết." }
    ],
    detailedContent: {
      roi: "Tiết kiệm 5-7 giờ research/tuần",
      difficulty: "Intermediate",
      tools: ["n8n", "SerpAPI", "OpenAI", "Google Sheets"],
      logic: [
        "Bước 1: Cron Node kích hoạt workflow khi bạn đang ngủ.",
        "Bước 2: HTTP Request gọi API (SerpAPI) để lấy 20 từ khóa trend nhất.",
        "Bước 3: AI lọc bỏ từ khóa rác, chọn 5 từ khóa có Volume cao, Cạnh tranh thấp.",
        "Bước 4: AI đóng vai SEO Expert, viết dàn ý (Title, H2, H3, Meta Description).",
        "Bước 5: Lưu kết quả vào Google Sheets để team Content triển khai."
      ],
      proTip: "Hãy dùng tham số 'gl=vn' trong API để lấy kết quả chính xác tại Việt Nam. Yêu cầu AI chấm điểm từ khóa trên thang 1-10 để dễ lọc."
    },
    jsonTemplate: createN8nJson("SheEcomAI - Keyword Research", ["Cron Trigger", "Search API", "OpenAI Analysis", "OpenAI Brief Gen", "Google Sheets", "Telegram"]),
    imageUrl: "https://images.unsplash.com/photo-1572177812156-58036aae439c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "AI Auto Draft Writer",
    shortDesc: "AI Viết Bài Nháp (Draft)",
    icon: PenTool,
    goal: "Biến một dàn ý thô thành bài viết hoàn chỉnh 1500+ từ, chuẩn SEO, có định dạng HTML sẵn sàng đăng tải.",
    trigger: "Webhook/Notion: Khi trạng thái đổi sang 'Write'.",
    steps: [
      { title: "Trigger", description: "Nhận Brief từ Notion." },
      { title: "AI Writer", description: "Viết từng phần (Intro, Body, Outro)." },
      { title: "Check Length", description: "Kiểm tra độ dài bài viết." },
      { title: "AI Expand", description: "Viết thêm nếu quá ngắn." },
      { title: "Update Doc", description: "Lưu bản nháp chờ duyệt." }
    ],
    detailedContent: {
      roi: "Tăng năng suất viết x5 lần (1 bài/10 phút)",
      difficulty: "Intermediate",
      tools: ["n8n", "Notion", "OpenAI (GPT-4)"],
      logic: [
        "Bước 1: Lắng nghe sự kiện cập nhật Database từ Notion.",
        "Bước 2: Tách dàn ý thành các phần nhỏ (Heading 2).",
        "Bước 3: Dùng Loop (Vòng lặp) để AI viết chi tiết từng đoạn văn.",
        "Bước 4: Gộp các đoạn văn lại, thêm thẻ HTML (bôi đậm, in nghiêng).",
        "Bước 5: Đẩy ngược lại vào trang Notion đó."
      ],
      proTip: "Đừng yêu cầu AI viết 1 lèo 2000 từ (nó sẽ bị lặp và sơ sài). Hãy yêu cầu viết từng chương một và ghép lại. Kết quả sẽ sâu sắc hơn nhiều."
    },
    jsonTemplate: createN8nJson("SheEcomAI - Auto Writer", ["Webhook (Notion)", "OpenAI Writer", "If Word Count", "OpenAI Expand", "Notion Update", "Telegram Notify"]),
    imageUrl: "https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Auto Publish to WordPress",
    shortDesc: "Đăng Bài WordPress Tự Động",
    icon: Globe,
    goal: "Loại bỏ quy trình copy-paste thủ công. Đẩy bài viết từ Notion/Doc thẳng lên Website với đầy đủ ảnh và SEO meta.",
    trigger: "Webhook: Khi bài viết được duyệt (Approved).",
    steps: [
      { title: "Webhook", description: "Nhận bài viết hoàn chỉnh." },
      { title: "Image Gen", description: "Tạo ảnh featured bằng DALL-E 3." },
      { title: "WP API", description: "Đăng bài lên WordPress." },
      { title: "SEO Update", description: "Cập nhật RankMath/Yoast." }
    ],
    detailedContent: {
      roi: "Tiết kiệm 15 phút/bài viết",
      difficulty: "Advanced",
      tools: ["n8n", "WordPress", "DALL-E 3", "RankMath"],
      logic: [
        "Bước 1: Webhook nhận dữ liệu bài viết (Title, Body, Category).",
        "Bước 2: Gọi DALL-E 3 tạo ảnh 16:9 dựa trên Title bài viết.",
        "Bước 3: Upload ảnh lên Media Library của WordPress -> Lấy ID ảnh.",
        "Bước 4: Tạo Post mới, gắn ID ảnh vào làm Featured Image.",
        "Bước 5: Update custom fields (metadata) cho plugin SEO."
      ],
      proTip: "Hãy dùng node 'HTML Extract' để tự động tạo Mục lục (Table of Contents) từ các thẻ H2 trong bài viết trước khi đăng."
    },
    jsonTemplate: createN8nJson("SheEcomAI - WordPress Publish", ["Webhook", "DALL-E 3 Image", "WordPress Post", "HTTP Request (SEO)"]),
    imageUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Auto Social Distribution",
    shortDesc: "Phân Phối Social Đa Kênh",
    icon: Share2,
    goal: "Một lần viết, phân phối mọi nơi. Tự động biến Blog Post thành Content cho Facebook, LinkedIn, Telegram.",
    trigger: "Wordpress Trigger: Khi có bài đăng mới.",
    steps: [
      { title: "WP Trigger", description: "Phát hiện bài mới." },
      { title: "AI Repurpose", description: "Viết lại caption cho từng kênh." },
      { title: "FB/LinkedIn", description: "Đăng bài kèm link." },
      { title: "Telegram", description: "Gửi thông báo vào nhóm." }
    ],
    detailedContent: {
      roi: "Phủ sóng thương hiệu 24/7",
      difficulty: "Beginner",
      tools: ["n8n", "Facebook API", "Telegram", "OpenAI"],
      logic: [
        "Bước 1: WordPress Trigger kích hoạt khi status = publish.",
        "Bước 2: AI đọc bài viết, tóm tắt 3 ý chính (Key takeaways).",
        "Bước 3: AI viết 1 status ngắn vui vẻ cho Facebook, 1 bài dài chuyên sâu cho LinkedIn.",
        "Bước 4: Thực thi đăng bài lên các nền tảng qua API.",
        "Bước 5: Gửi link vào nhóm chat nội bộ để team vào tương tác (seeding)."
      ],
      proTip: "Với Facebook, hãy đăng ảnh + caption trước, rồi để link bài viết dưới Comment đầu tiên (n8n làm được việc này) để tránh bị bóp tương tác."
    },
    jsonTemplate: createN8nJson("SheEcomAI - Social Distribute", ["WordPress Trigger", "OpenAI Repurpose", "Facebook API", "Telegram API"]),
    imageUrl: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Short Video Script Gen",
    shortDesc: "Tạo Kịch Bản Video Ngắn",
    icon: Video,
    goal: "Không bao giờ bí ý tưởng quay TikTok/Reels. Tự động chuyển đổi nội dung text thành kịch bản video viral.",
    trigger: "Cron: Hàng ngày hoặc khi có Blog mới.",
    steps: [
      { title: "Input", description: "Lấy nội dung Blog/News." },
      { title: "AI Script", description: "Viết kịch bản phân cảnh." },
      { title: "TTS API", description: "Chuyển văn bản thành giọng nói." },
      { title: "Drive", description: "Lưu file để Editor dựng." }
    ],
    detailedContent: {
      roi: "Tiết kiệm 20$ mỗi kịch bản thuê ngoài",
      difficulty: "Intermediate",
      tools: ["n8n", "OpenAI", "ElevenLabs (TTS)", "Drive"],
      logic: [
        "Bước 1: Lấy nội dung text đầu vào.",
        "Bước 2: Prompt AI: 'Hãy đóng vai Tiktoker triệu view, viết kịch bản 60s gồm: Hook (3s đầu), Thân bài (3 tips), CTA (Kêu gọi hành động)'.",
        "Bước 3: Gửi text sang ElevenLabs để tạo file MP3 giọng đọc AI truyền cảm.",
        "Bước 4: Lưu file Script (Doc) và Audio (MP3) vào folder Google Drive.",
        "Bước 5: Tag Video Editor vào xử lý."
      ],
      proTip: "Yêu cầu AI thêm các chỉ dẫn hình ảnh (Visual Cues) vào kịch bản, ví dụ: [Cảnh quay cận mặt], [Chèn meme khóc thét], để Editor dễ làm việc."
    },
    jsonTemplate: createN8nJson("SheEcomAI - Video Script", ["Cron Trigger", "OpenAI Script", "HTTP (TTS)", "Google Drive"]),
    imageUrl: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "SEO Monitoring & Indexing",
    shortDesc: "Giám Sát & Index SEO",
    icon: Activity,
    goal: "Đảm bảo công sức viết bài không đổ sông đổ bể. Google phải Index bài viết thì mới có Top.",
    trigger: "Cron: Chạy mỗi 48 giờ.",
    steps: [
      { title: "Cron", description: "Lịch quét định kỳ." },
      { title: "Sitemap", description: "Lấy danh sách URL mới." },
      { title: "GSC API", description: "Kiểm tra trạng thái Index." },
      { title: "Request", description: "Yêu cầu Index nếu chưa có." },
      { title: "Report", description: "Báo cáo link lỗi." }
    ],
    detailedContent: {
      roi: "Tăng tốc độ lên Top Google x2 lần",
      difficulty: "Advanced",
      tools: ["n8n", "Google Search Console API", "Telegram"],
      logic: [
        "Bước 1: Đọc file Sitemap.xml của website để lấy 10 bài mới nhất.",
        "Bước 2: Dùng Google Search Console API kiểm tra trạng thái từng URL.",
        "Bước 3: Nếu trạng thái != 'Indexed', gọi API 'Request Indexing'.",
        "Bước 4: Tổng hợp danh sách các URL bị lỗi (404, 500) gửi về Telegram cho kỹ thuật xử lý.",
        "Bước 5: Sao lưu dữ liệu về Google Sheet để theo dõi tiến độ."
      ],
      proTip: "Google giới hạn số lần Request Indexing mỗi ngày (khoảng 200). Hãy dùng n8n để phân phối, chỉ request những link thực sự quan trọng."
    },
    jsonTemplate: createN8nJson("SheEcomAI - Index & Backup", ["Cron 48h", "HTTP (Search Console)", "If Not Indexed", "HTTP Request", "Drive Backup"]),
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    title: "Lead Magnet Delivery",
    shortDesc: "Phễu Thu Lead Tự Động",
    icon: Mail,
    goal: "Chăm sóc khách hàng ngay lập tức khi họ để lại thông tin. Tăng tỷ lệ chuyển đổi từ Lead lạnh sang Lead ấm.",
    trigger: "Webhook: Form Submission (Elementor/Typeform).",
    steps: [
      { title: "Form", description: "Nhận thông tin khách." },
      { title: "Email 1", description: "Gửi quà (Ebook) ngay lập tức." },
      { title: "Sheet", description: "Lưu vào CRM." },
      { title: "Wait", description: "Đợi 1 ngày." },
      { title: "Email 2", description: "Follow-up hỏi thăm." }
    ],
    detailedContent: {
      roi: "Tăng tỷ lệ mở email lên 40%",
      difficulty: "Beginner",
      tools: ["n8n", "Gmail/SendGrid", "Google Sheets"],
      logic: [
        "Bước 1: Khách điền form nhận Ebook trên Landing Page.",
        "Bước 2: Webhook nhận Email + Tên.",
        "Bước 3: Gửi Email 1 (Kèm link Drive) ngay lập tức. Tốc độ là vàng!",
        "Bước 4: Lưu data vào Sheet CRM.",
        "Bước 5: Dùng node 'Wait' đợi 24h, sau đó gửi Email 2: 'Bạn đã đọc sách chưa? Có phần này hay lắm...'"
      ],
      proTip: "Cá nhân hóa tiêu đề Email bằng tên khách hàng (Ví dụ: 'Mandy ơi, quà của bạn đây') sẽ giúp tỷ lệ mở email tăng vọt."
    },
    jsonTemplate: createN8nJson("SheEcomAI - Lead Magnet", ["Webhook (Form)", "Gmail Send", "Google Sheets", "Wait 1 Day", "Gmail Followup"]),
    imageUrl: "https://images.unsplash.com/photo-1557200130-472295220a6f?auto=format&fit=crop&w=800&q=80"
  }
];

export const PROMPTS: AI_Prompt[] = [
  {
    title: "Mô Tả Shopee Chuẩn SEO",
    content: "Đóng vai chuyên gia Copywriting E-commerce. Hãy viết mô tả sản phẩm cho [Tên Sản Phẩm] theo công thức AIDA. Nhấn mạnh vào lợi ích [Lợi ích chính]. Bao gồm danh sách tính năng, hướng dẫn sử dụng và Hashtag chuẩn SEO Shopee. Giọng văn: Thân thiện, thúc giục mua hàng."
  },
  {
    title: "Facebook Ads CTR Cao",
    content: "Viết 3 phiên bản Ad Copy cho sản phẩm [Tên Sản Phẩm].\n- Bản 1: Tập trung vào nỗi đau (Pain point).\n- Bản 2: Tập trung vào khao khát (Desire).\n- Bản 3: Kể chuyện (Storytelling).\nMỗi bản đều phải có Hook gây sốc trong 3 giây đầu."
  },
  {
    title: "Kế Hoạch Content 1 Tuần",
    content: "Lên lịch content 7 ngày cho Fanpage bán [Sản phẩm]. Tỉ lệ: 40% Chia sẻ giá trị, 30% Giải trí/Tương tác, 30% Bán hàng. Đầu ra: Dạng bảng gồm Ngày, Chủ đề, Định dạng (Ảnh/Video), Caption nháp."
  }
];

export const CHECKLIST_DAYS: DayPlan[] = [
  { day: 1, task: "Cài đặt tài khoản n8n (Cloud hoặc Self-host)", result: "Có workspace làm việc" },
  { day: 2, task: "Thiết lập Workflow 1 (Nghiên cứu từ khóa)", result: "Có kho ý tưởng tự động" },
  { day: 3, task: "Thiết lập Workflow 2 & 3 (Viết & Đăng bài)", result: "Có bài viết nháp tự động" },
  { day: 4, task: "Thiết lập Workflow 4 (Social Share)", result: "Social luôn active" },
  { day: 5, task: "Thiết lập Workflow 5 (Video Script)", result: "Có sẵn kịch bản quay" },
  { day: 6, task: "Thiết lập Workflow 7 (Lead Magnet)", result: "Hệ thống thu phễu sẵn sàng" },
  { day: 7, task: "Kiểm tra toàn bộ & Backup (Workflow 6)", result: "Hệ thống vận hành trơn tru" },
];