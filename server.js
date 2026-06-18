// Nạp két sắt .env
require('dotenv').config();

const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const app = express();

// Kết nối với Supabase lấy từ .env
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Cấu hình để Server hiểu dữ liệu gửi lên và phục vụ thư mục public
app.use(express.json());
app.use(express.static('QUOCTHINH-TQC')); // Cực kỳ quan trọng: Lệnh này giúp hiển thị các file HTML của bạn!

// ==========================================
// ĐỊNH NGHĨA CÁC API (Nơi giao tiếp với Supabase)
// ==========================================

// API: Lấy danh sách bài viết (Thay cho code cũ trong main.js)
app.get('/api/articles', async (req, res) => {
    // Dùng query y hệt bên main.js cũ
    let { data, error } = await supabase
        .from('articles')
        .select('id, title, content, created_at, cover_url, departments(name, slug), profiles(full_name)')
        .eq('status', 'published')
        .order('created_at', { ascending: false });

    if (error) {
        return res.status(500).json({ error: error.message });
    }
    
    // Gửi dữ liệu về cho Frontend
    res.json(data);
});

// Khởi động Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Hệ thống đang chạy tại: http://localhost:${PORT}`);
});