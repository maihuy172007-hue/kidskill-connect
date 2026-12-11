# KidSkill Connect – Nền Tảng Kết Nối Trung Tâm Kỹ Năng Trẻ Em & Phụ Huynh TP.HCM

Website giúp phụ huynh tại TP.HCM tra cứu, so sánh học phí của **10 trung tâm kỹ năng uy tín cho trẻ em** và đăng ký tư vấn miễn phí.

## Công nghệ sử dụng (100% Miễn phí)
- **Frontend:** React + Vite + Tailwind CSS + React Router
- **Database:** Firebase Cloud Firestore (Gói Spark Free – không cần thẻ tín dụng)
- **Media (Hình ảnh, Âm thanh, Video):** Lưu hình ảnh & âm thanh tại `public/media/` (phân phối miễn phí qua Vercel CDN) + nhúng Video YouTube
- **Lưu trữ mã nguồn:** GitHub Free
- **Tên miền & Hosting tự động:** Vercel Hobby Plan (`*.vercel.app`)

## Chạy website trên máy tính (Local)
```bash
npm install
npm run dev
```

## Nạp dữ liệu 10 trung tâm lên Firebase Firestore
1. Sao chép `.env.example` thành `.env` và điền thông tin ứng dụng Web từ Firebase Console.
2. Chạy lệnh:
```bash
node scripts/seedFirestore.mjs
```
