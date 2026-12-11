import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0B2545] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-sky-500 text-[#0B2545] font-bold">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="block text-lg font-extrabold text-white">
                  KidSkill <span className="text-amber-400">Connect</span>
                </span>
                <span className="block text-xs text-slate-400">
                  Nền tảng kết nối trung tâm kỹ năng trẻ em & phụ huynh tại TP.HCM
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300/90">
              Đồng hành cùng phụ huynh TP.HCM tìm kiếm môi trường phát triển kỹ năng sống, STEM, nghệ thuật và thể chất uy tín, minh bạch học phí cho trẻ từ 4 đến 16 tuổi.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-teal-300">
              <ShieldCheck className="h-4 w-4" />
              Hoàn toàn miễn phí cho phụ huynh — Không phí ẩn
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Khám phá</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link to="/trung-tam" className="hover:text-amber-400 transition-colors">
                  10 Trung tâm & Khóa học TP.HCM
                </Link>
              </li>
              <li>
                <Link to="/chinh-sach" className="hover:text-amber-400 transition-colors">
                  Chính sách & Cam kết
                </Link>
              </li>
              <li>
                <Link to="/dang-ky-tu-van" className="hover:text-amber-400 transition-colors">
                  Đăng ký tư vấn miễn phí
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Hỗ trợ phụ huynh</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>TP. Hồ Chí Minh (Hỗ trợ kết nối khắp 22 quận, huyện & TP. Thủ Đức)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <span>1900 6868 (Miễn phí tư vấn)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <span>hotro@kidskillconnect.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} KidSkill Connect TP.HCM. Xây dựng bằng React, Firebase & Vercel.</p>
          <p>Học phí hiển thị mang tính tham khảo công khai từ các trung tâm.</p>
        </div>
      </div>
    </footer>
  );
}
