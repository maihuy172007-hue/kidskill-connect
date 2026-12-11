import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Star,
  Clock,
  Users,
  CheckCircle2,
  PlayCircle,
  Volume2,
  Database,
  Filter,
  ArrowRight,
  X,
  BookOpen,
} from 'lucide-react';
import { HCMC_DISTRICTS, SKILL_CATEGORIES } from '../data/mockData';
import { fetchCenters } from '../services/dataService';

function formatVND(value) {
  return new Intl.NumberFormat('vi-VN').format(value) + 'đ';
}

const TUITION_RANGES = [
  { id: 'all', label: 'Tất cả mức học phí' },
  { id: 'under-1.5m', label: 'Dưới 1.500.000đ' },
  { id: '1.5m-3m', label: '1.500.000đ – 3.000.000đ' },
  { id: 'over-3m', label: 'Trên 3.000.000đ' },
];

export default function CentersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [centers, setCenters] = useState([]);
  const [dataSource, setDataSource] = useState('local');
  const [loading, setLoading] = useState(true);

  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'Tất cả'
  );
  const [selectedDistrict, setSelectedDistrict] = useState('Tất cả quận/huyện');
  const [selectedTuition, setSelectedTuition] = useState('all');
  const [activeVideoCenter, setActiveVideoCenter] = useState(null);
  const [openAudioId, setOpenAudioId] = useState(null);

  useEffect(() => {
    fetchCenters().then(({ centers: loaded, source }) => {
      setCenters(loaded);
      setDataSource(source);
      setLoading(false);
    });
  }, []);

  const filteredCenters = useMemo(() => {
    return centers.filter((center) => {
      const matchCategory =
        selectedCategory === 'Tất cả' || center.category === selectedCategory;

      const matchDistrict =
        selectedDistrict === 'Tất cả quận/huyện' ||
        center.district === selectedDistrict ||
        center.branches.toLowerCase().includes(selectedDistrict.toLowerCase());

      let matchTuition = true;
      if (selectedTuition === 'under-1.5m') {
        matchTuition = center.minTuition < 1500000;
      } else if (selectedTuition === '1.5m-3m') {
        matchTuition = center.minTuition <= 3000000 && center.maxTuition >= 1500000;
      } else if (selectedTuition === 'over-3m') {
        matchTuition = center.maxTuition > 3000000;
      }

      const q = keyword.trim().toLowerCase();
      const matchKeyword =
        !q ||
        center.name.toLowerCase().includes(q) ||
        center.district.toLowerCase().includes(q) ||
        center.branches.toLowerCase().includes(q) ||
        center.category.toLowerCase().includes(q) ||
        center.description.toLowerCase().includes(q) ||
        center.courses.some((course) => course.name.toLowerCase().includes(q));

      return matchCategory && matchDistrict && matchTuition && matchKeyword;
    });
  }, [centers, selectedCategory, selectedDistrict, selectedTuition, keyword]);

  const resetFilters = () => {
    setKeyword('');
    setSelectedCategory('Tất cả');
    setSelectedDistrict('Tất cả quận/huyện');
    setSelectedTuition('all');
    setSearchParams({});
  };

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0B2545] via-[#0F4C81] to-teal-700 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-amber-200">
                <BookOpen className="h-3.5 w-3.5" />
                Danh bạ kiểm duyệt tại TP. Hồ Chí Minh
              </span>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Các Trung Tâm & Khóa Học Kỹ Năng TP.HCM
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">
                Tổng hợp 10 trung tâm kỹ năng uy tín cho trẻ em tại TP.HCM kèm thông tin chi tiết từng khóa học, độ tuổi và học phí tham khảo minh bạch.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur md:self-auto">
              <Database className="h-4 w-4 text-amber-300" />
              {dataSource === 'firebase'
                ? 'Nguồn dữ liệu: Firebase Cloud Firestore'
                : 'Nguồn dữ liệu: Dữ liệu chuẩn cục bộ'}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="mx-auto -mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-900/5 sm:p-5">
          <div className="grid gap-3 md:grid-cols-12">
            {/* Search input */}
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Tìm tên trung tâm, khóa học (VD: Scratch, MC nhí, Piano...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:border-[#0F4C81] focus:bg-white focus:outline-none"
              />
            </div>

            {/* District select */}
            <div className="md:col-span-3">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                aria-label="Lọc theo quận tại TP.HCM"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 focus:border-[#0F4C81] focus:bg-white focus:outline-none"
              >
                {HCMC_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Tuition select */}
            <div className="md:col-span-3">
              <select
                value={selectedTuition}
                onChange={(e) => setSelectedTuition(e.target.value)}
                aria-label="Lọc theo mức học phí"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700 focus:border-[#0F4C81] focus:bg-white focus:outline-none"
              >
                {TUITION_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset button */}
            <div className="md:col-span-1">
              <button
                type="button"
                onClick={resetFilters}
                title="Đặt lại bộ lọc"
                className="flex h-full w-full items-center justify-center gap-1 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                <Filter className="h-4 w-4" />
                <span className="md:hidden">Đặt lại</span>
              </button>
            </div>
          </div>

          {/* Category pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#0F4C81] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results count */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
          <p>
            Hiển thị <strong className="text-[#0B2545]">{filteredCenters.length}</strong> /{' '}
            {centers.length} trung tâm kỹ năng tại TP.HCM
          </p>
          <p className="text-xs text-slate-500">
            * Học phí là mức tham khảo công khai, có thể ưu đãi thêm khi đăng ký theo kỳ.
          </p>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : filteredCenters.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-lg font-bold text-slate-800">
              Không tìm thấy trung tâm phù hợp với bộ lọc hiện tại
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Hãy thử đổi quận/huyện, mở rộng khoảng học phí hoặc đặt lại bộ lọc nhé.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#0F4C81] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B3A63]"
            >
              Xem toàn bộ 10 trung tâm
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {filteredCenters.map((center, index) => (
              <article
                key={center.id}
                className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Top overview */}
                <div className="grid lg:grid-cols-12">
                  {/* Image */}
                  <div className="relative lg:col-span-4">
                    <img
                      src={center.image}
                      alt={center.name}
                      className="h-60 w-full object-cover lg:h-full"
                    />
                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#0B2545]/90 px-3 py-1 text-xs font-bold text-white">
                        #{index + 1} · {center.category}
                      </span>
                      {center.badge && (
                        <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-[#0B2545]">
                          {center.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Center details */}
                  <div className="p-6 lg:col-span-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-extrabold text-[#0B2545] sm:text-2xl">
                          {center.name}
                        </h2>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-4 w-4 text-teal-600" />
                            {center.address}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-4 w-4 text-sky-600" />
                            Độ tuổi: <strong>{center.ageRange}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 border border-amber-200/70">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-extrabold text-amber-800">
                          {center.rating}
                        </span>
                        <span className="text-xs text-amber-700">
                          ({center.reviewCount} đánh giá)
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {center.description}
                    </p>

                    <div className="mt-4 grid gap-2 sm:grid-cols-3">
                      {center.highlights.map((hl) => (
                        <div
                          key={hl}
                          className="flex items-start gap-2 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>

                    {/* Media & Quick Info row */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveVideoCenter(center)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0F4C81] hover:bg-sky-100 transition-colors"
                        >
                          <PlayCircle className="h-4 w-4" />
                          Xem video lớp học
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenAudioId((prev) => (prev === center.id ? null : center.id))
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-colors"
                        >
                          <Volume2 className="h-4 w-4" />
                          Nghe giới thiệu
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-slate-500">Học phí tham khảo: </span>
                        <span className="text-sm font-extrabold text-teal-700">
                          {formatVND(center.minTuition)} – {formatVND(center.maxTuition)}
                        </span>
                      </div>
                    </div>

                    {openAudioId === center.id && (
                      <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                        <p className="mb-2 text-xs font-semibold text-amber-900">
                          Audio giới thiệu nhanh – {center.shortName}
                        </p>
                        <audio controls src={center.audioUrl} className="h-9 w-full" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Courses & Tuition table */}
                <div className="border-t border-slate-200 bg-slate-50/70 p-5 sm:p-6">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B2545]">
                      Các khóa học & học phí tại {center.shortName} ({center.courses.length} khóa)
                    </h3>
                    <span className="text-xs font-medium text-slate-500">
                      Khu vực cơ sở: {center.branches}
                    </span>
                  </div>

                  <div className="grid gap-3 md:grid-cols-3">
                    {center.courses.map((course) => (
                      <div
                        key={course.id}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-bold text-teal-700">
                              {course.level}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-500">
                              {course.ageRange}
                            </span>
                          </div>
                          <h4 className="mt-2 text-sm font-bold text-[#0B2545]">
                            {course.name}
                          </h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {course.summary}
                          </p>
                          <div className="mt-3 space-y-1 text-xs text-slate-500">
                            <p className="flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-slate-400" />
                              {course.duration} · {course.schedule}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                          <div>
                            <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                              Học phí
                            </span>
                            <span className="text-sm font-extrabold text-orange-600">
                              {course.tuition}
                            </span>
                          </div>
                          <Link
                            to={`/dang-ky-tu-van?centerId=${center.id}&courseId=${course.id}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#0F4C81] px-3 py-2 text-xs font-bold text-white hover:bg-[#0B3A63] transition-colors"
                          >
                            Đăng ký
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Video Modal */}
      {activeVideoCenter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveVideoCenter(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <h3 className="text-sm font-bold text-[#0B2545]">
                  {activeVideoCenter.videoTitle}
                </h3>
                <p className="text-xs text-slate-500">{activeVideoCenter.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoCenter(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Đóng video"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={activeVideoCenter.videoEmbedUrl}
                title={activeVideoCenter.videoTitle}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
