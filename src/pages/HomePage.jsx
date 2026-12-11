import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ShieldCheck,
  BadgeDollarSign,
  HeartHandshake,
  Compass,
  Sparkles,
  Star,
  Sun,
  Mic,
  Cpu,
  Palette,
  Music,
  Trophy,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Volume2,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_US, ESSENTIAL_SKILLS } from '../data/mockData';
import { fetchCenters } from '../services/dataService';

const ICON_MAP = {
  ShieldCheck,
  BadgeDollarSign,
  HeartHandshake,
  Compass,
  Sparkles,
  Star,
  Sun,
  Mic,
  Cpu,
  Palette,
  Music,
  Trophy,
};

function formatVND(value) {
  return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
}

export default function HomePage() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [featuredCenters, setFeaturedCenters] = useState([]);

  useEffect(() => {
    fetchCenters().then(({ centers }) => {
      setFeaturedCenters(centers.filter((c) => c.featured).slice(0, 4));
    });
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = searchKeyword.trim();
    navigate(q ? `/trung-tam?q=${encodeURIComponent(q)}` : '/trung-tam');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/90 via-[#FDFBF7] to-[#FDFBF7] pb-16 pt-10 lg:pb-24 lg:pt-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-teal-800">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                Nền tảng kết nối giáo dục kỹ năng miễn phí tại TP.HCM
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#0B2545] sm:text-4xl lg:text-5xl">
                Tìm đúng <span className="text-[#0F4C81]">trung tâm kỹ năng</span> giúp con tự tin tỏa sáng
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
                KidSkill Connect kết nối phụ huynh TP.HCM với{' '}
                <strong className="font-semibold text-slate-800">10+ trung tâm uy tín đã kiểm duyệt</strong>{' '}
                — minh bạch học phí, rõ ràng lộ trình từ 4 đến 16 tuổi và hỗ trợ tư vấn 100% miễn phí.
              </p>

              {/* Quick search */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-7 flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-md shadow-slate-900/5 sm:flex-row"
              >
                <div className="flex flex-1 items-center gap-2.5 px-3">
                  <Search className="h-5 w-5 shrink-0 text-slate-400" />
                  <input
                    type="text"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    placeholder="Tìm lập trình, MC nhí, mỹ thuật, bóng đá, Quận 3..."
                    className="w-full bg-transparent py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F4C81] px-5 py-3 text-sm font-bold text-white hover:bg-[#0B3A63] transition-colors"
                >
                  Tìm trung tâm
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* CTA buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/trung-tam"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-orange-500/20 hover:from-amber-600 hover:to-orange-600 transition-all"
                >
                  Xem 10 trung tâm & học phí
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/dang-ky-tu-van"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:border-[#0F4C81] hover:text-[#0F4C81] transition-colors"
                >
                  Đăng ký tư vấn miễn phí
                </Link>
              </div>

              {/* Trust metrics */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6">
                <div>
                  <p className="text-2xl font-extrabold text-[#0F4C81]">10+</p>
                  <p className="text-xs font-medium text-slate-500">Trung tâm uy tín TP.HCM</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-teal-600">30+</p>
                  <p className="text-xs font-medium text-slate-500">Khóa học minh bạch học phí</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-amber-600">0đ</p>
                  <p className="text-xs font-medium text-slate-500">Phí kết nối & tư vấn</p>
                </div>
              </div>
            </div>

            {/* Right visual */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border-4 border-white shadow-2xl shadow-slate-900/10">
                  <img
                    src="/media/hero-kids-skills.jpg"
                    alt="Trẻ em hào hứng học kỹ năng và Robotics cùng giáo viên tại trung tâm TP.HCM"
                    className="h-[320px] w-full object-cover sm:h-[420px]"
                  />
                </div>

                {/* Floating trust badge */}
                <div className="animate-float-slow absolute -bottom-5 left-4 right-4 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-xl backdrop-blur sm:left-6 sm:right-auto sm:max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Đã kiểm duyệt chất lượng</p>
                      <p className="text-xs text-slate-500">
                        Học phí rõ ràng · Có buổi trải nghiệm thử
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GIỚI THIỆU NỀN TẢNG */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600">
                Giới thiệu nền tảng
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                Cầu nối tin cậy giữa phụ huynh TP.HCM và các trung tâm kỹ năng chất lượng
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Nhiều phụ huynh mong muốn cho con rèn luyện thêm kỹ năng sống, lập trình, giao tiếp hay nghệ thuật nhưng lại mất hàng tuần tìm kiếm trên mạng, khó so sánh học phí và lo ngại chất lượng thực tế.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                <strong className="font-semibold text-slate-800">KidSkill Connect</strong> ra đời để giải quyết trọn vẹn nỗi lo đó: chúng tôi tổng hợp thông tin minh bạch về chương trình, độ tuổi, địa chỉ và học phí tham khảo của các trung tâm uy tín tại TP.HCM, đồng thời kết nối phụ huynh đăng ký tư vấn & học thử hoàn toàn miễn phí.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'So sánh học phí & lịch học trên 1 màn hình',
                  'Đa dạng 6 nhóm kỹ năng từ 4 – 16 tuổi',
                  'Cơ sở trải khắp các quận TP.HCM',
                  'Cam kết bảo mật thông tin phụ huynh',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Audio intro + visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                    <Volume2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0B2545]">
                      Góc Audio Thư Giãn & Giới Thiệu
                    </h3>
                    <p className="text-xs text-slate-500">
                      Âm thanh chào mừng từ KidSkill Connect (lưu trữ miễn phí)
                    </p>
                  </div>
                </div>
                <audio
                  controls
                  src="/media/gioi-thieu-kidskill.wav"
                  className="mt-4 w-full"
                >
                  Trình duyệt của bạn không hỗ trợ phát âm thanh.
                </audio>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <img
                    src="/media/skills-stem-robotics.jpg"
                    alt="Lớp STEM Robotics"
                    className="h-28 w-full rounded-xl object-cover"
                  />
                  <img
                    src="/media/skills-arts-music.jpg"
                    alt="Lớp Mỹ thuật và Âm nhạc"
                    className="h-28 w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LÝ DO NÊN CHỌN CHÚNG TÔI */}
      <section className="bg-slate-50/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
              Giá trị khác biệt
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
              Lý do phụ huynh nên chọn KidSkill Connect
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Đặt sự an toàn, hứng thú học tập của trẻ và sự an tâm của phụ huynh làm ưu tiên hàng đầu.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((reason) => {
              const Icon = ICON_MAP[reason.icon] || ShieldCheck;
              return (
                <div
                  key={reason.id}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${reason.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0B2545]">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CÁC KỸ NĂNG CẦN THIẾT CHO TRẺ */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600">
                Hành trang thế kỷ 21
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                Các kỹ năng cần thiết cho trẻ phát triển toàn diện
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Chọn nhóm kỹ năng bạn quan tâm để xem ngay các trung tâm & học phí tương ứng tại TP.HCM.
              </p>
            </div>
            <Link
              to="/trung-tam"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C81] hover:text-amber-600"
            >
              Xem tất cả khóa học
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ESSENTIAL_SKILLS.map((skill) => {
              const Icon = ICON_MAP[skill.icon] || Sparkles;
              return (
                <div
                  key={skill.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-sky-200 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${skill.color} text-white shadow-sm`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                        {skill.ageGroup}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#0B2545]">{skill.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {skill.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                      {skill.outcomes.map((out) => (
                        <li
                          key={out}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                          {out}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/trung-tam?category=${encodeURIComponent(skill.category)}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C81] hover:text-orange-600 transition-colors"
                  >
                    Xem trung tâm đào tạo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TRUNG TÂM NỔI BẬT TP.HCM */}
      <section className="bg-sky-50/60 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0F4C81]">
                Đối tác tiêu biểu TP.HCM
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                Một số trung tâm kỹ năng được phụ huynh yêu thích
              </h2>
            </div>
            <Link
              to="/trung-tam"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F4C81] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0B3A63] transition-colors"
            >
              Xem đủ 10 trung tâm TP.HCM
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCenters.map((center) => (
              <div
                key={center.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-40">
                  <img
                    src={center.image}
                    alt={center.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0F4C81] shadow-sm">
                    {center.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-teal-600" />
                      {center.district}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {center.rating}
                    </span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-sm font-bold text-[#0B2545]">
                    {center.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500">
                    Độ tuổi: <strong className="text-slate-700">{center.ageRange}</strong>
                  </p>
                  <p className="mt-1 text-xs font-bold text-teal-700">
                    Từ {formatVND(center.minTuition)}
                  </p>
                  <div className="mt-auto pt-4">
                    <Link
                      to={`/dang-ky-tu-van?centerId=${center.id}`}
                      className="block w-full rounded-lg bg-slate-100 py-2 text-center text-xs font-bold text-[#0F4C81] hover:bg-[#0F4C81] hover:text-white transition-colors"
                    >
                      Đăng ký tư vấn
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B2545] via-[#0F4C81] to-teal-700 px-6 py-12 text-center text-white shadow-xl sm:px-12">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-amber-200">
              <Users className="h-4 w-4" />
              Hỗ trợ 1-1 chọn khóa học theo độ tuổi của bé
            </div>
            <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Chưa biết khóa kỹ năng nào hợp với bé nhà mình?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-sky-100 sm:text-base">
              Để lại thông tin độ tuổi và quận bạn đang sống tại TP.HCM — chúng tôi sẽ gợi ý lộ trình và đặt lịch trải nghiệm thử hoàn toàn miễn phí.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/dang-ky-tu-van"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-[#0B2545] shadow-lg hover:bg-amber-300 transition-colors"
              >
                Đăng ký tư vấn ngay
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/chinh-sach"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors"
              >
                Xem Chính sách & Cam kết
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
