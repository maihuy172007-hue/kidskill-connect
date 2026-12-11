import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { GraduationCap, Menu, X, Database, PhoneCall } from 'lucide-react';
import { isFirebaseConfigured } from '../lib/firebase';

const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ' },
  { to: '/trung-tam', label: 'Trung tâm & Khóa học' },
  { to: '/chinh-sach', label: 'Chính sách & Cam kết' },
  { to: '/dang-ky-tu-van', label: 'Đăng ký tư vấn' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-sky-50 text-[#0F4C81]'
        : 'text-slate-600 hover:text-[#0F4C81] hover:bg-slate-100/80'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F4C81] to-teal-600 text-white shadow-sm group-hover:scale-105 transition-transform">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-[#0F4C81]">
              KidSkill <span className="text-amber-600">Connect</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              Ươm Mầm Kỹ Năng TP.HCM
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-3 md:flex">
          <span
            title={
              isFirebaseConfigured
                ? 'Đã kết nối cơ sở dữ liệu Firebase Cloud Firestore'
                : 'Đang chạy dữ liệu mẫu cục bộ (sẽ kết nối Firebase ở Bước 4)'
            }
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${
              isFirebaseConfigured
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-amber-50 text-amber-700 border-amber-200'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            {isFirebaseConfigured ? 'Firebase Live' : 'Local Demo'}
          </span>

          <Link
            to="/dang-ky-tu-van"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-orange-500/20 hover:from-amber-600 hover:to-orange-600 transition-all"
          >
            <PhoneCall className="h-4 w-4" />
            Tư vấn miễn phí
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Mở menu điều hướng"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${
                  isFirebaseConfigured
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                {isFirebaseConfigured ? 'Firebase Live' : 'Local Demo'}
              </span>
              <Link
                to="/dang-ky-tu-van"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-bold text-white"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                Tư vấn miễn phí
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
