import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send,
  CheckCircle2,
  ShieldCheck,
  Clock,
  PhoneCall,
  MapPin,
  Database,
  AlertCircle,
  BookOpen,
  Search,
} from 'lucide-react';
import { HCMC_DISTRICTS } from '../data/mockData';
import {
  fetchCenters,
  submitConsultation,
  getLocalConsultations,
} from '../services/dataService';
import { isFirebaseConfigured } from '../lib/firebase';

const AGE_GROUPS = [
  '4 – 6 tuổi (Mầm non – Tiền tiểu học)',
  '7 – 9 tuổi (Tiểu học giai đoạn đầu)',
  '10 – 12 tuổi (Tiểu học cuối cấp – THCS)',
  '13 – 16 tuổi (THCS – THPT)',
];

const PREFERRED_TIMES = [
  'Bất kỳ khung giờ nào trong ngày',
  'Buổi sáng (8:30 – 11:30)',
  'Buổi chiều (13:30 – 17:30)',
  'Buổi tối (18:00 – 20:30)',
  'Cuối tuần (Thứ 7 – Chủ Nhật)',
];

export default function ConsultationPage() {
  const [searchParams] = useSearchParams();
  const formSectionRef = useRef(null);

  const [centers, setCenters] = useState([]);
  const [loadingCenters, setLoadingCenters] = useState(true);

  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Quận 3');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState(AGE_GROUPS[1]);
  const [selectedCenterId, setSelectedCenterId] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [preferredTime, setPreferredTime] = useState(PREFERRED_TIMES[0]);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedResult, setSubmittedResult] = useState(null);
  const [recentLocal, setRecentLocal] = useState([]);
  const [tableFilter, setTableFilter] = useState('');

  useEffect(() => {
    setRecentLocal(getLocalConsultations());

    fetchCenters().then(({ centers: loaded }) => {
      setCenters(loaded);
      setLoadingCenters(false);

      const paramCenterId = searchParams.get('centerId');
      const paramCourseId = searchParams.get('courseId');

      const matchedCenter =
        loaded.find((c) => c.id === paramCenterId) || loaded[0];

      if (matchedCenter) {
        setSelectedCenterId(matchedCenter.id);
        const matchedCourse =
          matchedCenter.courses.find((course) => course.id === paramCourseId) ||
          matchedCenter.courses[0];
        if (matchedCourse) {
          setSelectedCourseId(matchedCourse.id);
        }
      }
    });
  }, [searchParams]);

  const selectedCenter = useMemo(
    () => centers.find((c) => c.id === selectedCenterId) || null,
    [centers, selectedCenterId]
  );

  const selectedCourse = useMemo(() => {
    if (!selectedCenter) return null;
    return (
      selectedCenter.courses.find((c) => c.id === selectedCourseId) ||
      selectedCenter.courses[0] ||
      null
    );
  }, [selectedCenter, selectedCourseId]);

  const handleCenterChange = (newCenterId) => {
    setSelectedCenterId(newCenterId);
    const center = centers.find((c) => c.id === newCenterId);
    if (center && center.courses.length > 0) {
      setSelectedCourseId(center.courses[0].id);
    } else {
      setSelectedCourseId('');
    }
  };

  const handleQuickPickCourse = (centerId, courseId) => {
    setSelectedCenterId(centerId);
    setSelectedCourseId(courseId);
    setSubmittedResult(null);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (parentName.trim().length < 2) {
      setErrorMsg('Vui lòng nhập họ tên phụ huynh (tối thiểu 2 ký tự).');
      return;
    }

    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^(0|\+84)[0-9]{8,10}$/.test(cleanPhone)) {
      setErrorMsg('Vui lòng nhập số điện thoại Việt Nam hợp lệ (VD: 0901234567).');
      return;
    }

    if (!selectedCenter || !selectedCourse) {
      setErrorMsg('Vui lòng chọn trung tâm và khóa học bạn quan tâm.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitConsultation({
        parentName,
        phone: cleanPhone,
        email,
        district,
        childName,
        childAge,
        centerId: selectedCenter.id,
        centerName: selectedCenter.name,
        courseName: selectedCourse.name,
        courseTuition: selectedCourse.tuition,
        preferredTime,
        notes,
      });

      setSubmittedResult(result);
      setRecentLocal(getLocalConsultations());
      setParentName('');
      setPhone('');
      setEmail('');
      setChildName('');
      setNotes('');
    } catch (err) {
      console.error('Lỗi gửi đăng ký tư vấn:', err);
      setErrorMsg(
        'Có lỗi khi lưu thông tin đăng ký. Vui lòng kiểm tra kết nối mạng và thử lại.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Flatten center + course rows for the summary table
  const allCourseRows = useMemo(() => {
    const q = tableFilter.trim().toLowerCase();
    const rows = [];
    for (const center of centers) {
      for (const course of center.courses) {
        if (
          !q ||
          center.name.toLowerCase().includes(q) ||
          center.district.toLowerCase().includes(q) ||
          center.category.toLowerCase().includes(q) ||
          course.name.toLowerCase().includes(q)
        ) {
          rows.push({
            centerId: center.id,
            centerShort: center.shortName,
            centerName: center.name,
            district: center.district,
            category: center.category,
            courseId: course.id,
            courseName: course.name,
            ageRange: course.ageRange,
            tuition: course.tuition,
          });
        }
      }
    }
    return rows;
  }, [centers, tableFilter]);

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0B2545] via-[#0F4C81] to-teal-700 py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-amber-200">
              <PhoneCall className="h-3.5 w-3.5" />
              Miễn phí 100% · Tư vấn chọn lớp & đặt lịch học thử
            </span>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Đăng Ký Tư Vấn Trung Tâm & Khóa Học
            </h1>
            <p className="mt-2 text-sm text-sky-100 sm:text-base">
              Điền bảng đăng ký bên dưới hoặc chọn nhanh trung tâm & khóa học từ bảng tổng hợp TP.HCM để nhận tư vấn lộ trình phù hợp nhất cho bé.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid: Form + Sidebar */}
      <section
        ref={formSectionRef}
        className="mx-auto mt-10 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Registration Form */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0B2545]">
                    Bảng Đăng Ký Tư Vấn Miễn Phí
                  </h2>
                  <p className="text-xs text-slate-500">
                    Các trường có dấu (*) là thông tin bắt buộc để tư vấn viên liên hệ.
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold border ${
                    isFirebaseConfigured
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}
                >
                  <Database className="h-3.5 w-3.5" />
                  {isFirebaseConfigured ? 'Lưu trực tiếp lên Firebase' : 'Lưu thử nghiệm Local'}
                </span>
              </div>

              {submittedResult ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-600" />
                    <div className="flex-1">
                      <h3 className="text-lg font-extrabold text-emerald-900">
                        Đăng ký tư vấn thành công!
                      </h3>
                      <p className="mt-1 text-sm text-emerald-800">
                        Cảm ơn phụ huynh <strong>{submittedResult.record.parentName}</strong>. Thông tin đã được ghi nhận với mã xác nhận{' '}
                        <code className="rounded bg-white px-2 py-0.5 font-bold text-emerald-900">
                          {submittedResult.id}
                        </code>
                        .
                      </p>

                      <div className="mt-4 grid gap-2 rounded-xl bg-white p-4 text-xs text-slate-700 sm:grid-cols-2">
                        <p>
                          <strong>Số điện thoại:</strong> {submittedResult.record.phone}
                        </p>
                        <p>
                          <strong>Độ tuổi của bé:</strong> {submittedResult.record.childAge}
                        </p>
                        <p className="sm:col-span-2">
                          <strong>Trung tâm:</strong> {submittedResult.record.centerName}
                        </p>
                        <p className="sm:col-span-2">
                          <strong>Khóa học:</strong> {submittedResult.record.courseName} (
                          <span className="font-bold text-orange-600">
                            {submittedResult.record.courseTuition}
                          </span>
                          )
                        </p>
                        <p className="sm:col-span-2 text-emerald-700 font-semibold">
                          {submittedResult.storage === 'firebase'
                            ? '✓ Đã lưu trực tiếp vào cơ sở dữ liệu Firebase Cloud Firestore.'
                            : '✓ Đang ở chế độ kiểm thử Local (lưu trên trình duyệt). Ở Bước 4 sẽ lưu thẳng lên Firebase.'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSubmittedResult(null)}
                        className="mt-5 rounded-xl bg-[#0F4C81] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0B3A63]"
                      >
                        Đăng ký thêm khóa học khác
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {errorMsg && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Parent Info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Họ và tên phụ huynh <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="VD: Nguyễn Thị Minh Anh"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Số điện thoại (Zalo) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="VD: 0901234567"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Email nhận tài liệu khóa học (không bắt buộc)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="VD: phuhuynh@gmail.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Khu vực đang sinh sống tại TP.HCM
                      </label>
                      <select
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      >
                        {HCMC_DISTRICTS.filter((d) => d !== 'Tất cả quận/huyện').map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                        <option value="Quận/Huyện khác tại TP.HCM">
                          Quận/Huyện khác tại TP.HCM
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Child Info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Tên gọi ở nhà / Họ tên bé
                      </label>
                      <input
                        type="text"
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="VD: Bé Gia Bảo"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Độ tuổi của bé <span className="text-rose-500">*</span>
                      </label>
                      <select
                        value={childAge}
                        onChange={(e) => setChildAge(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      >
                        {AGE_GROUPS.map((age) => (
                          <option key={age} value={age}>
                            {age}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Center & Course Selection */}
                  <div className="rounded-2xl border border-sky-200/80 bg-sky-50/50 p-4 space-y-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F4C81]">
                      Chọn Trung tâm & Khóa học quan tâm
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          Trung tâm tại TP.HCM <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={selectedCenterId}
                          disabled={loadingCenters}
                          onChange={(e) => handleCenterChange(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#0F4C81] focus:outline-none"
                        >
                          {centers.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name} ({c.district})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700">
                          Khóa học <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={selectedCourseId}
                          disabled={!selectedCenter}
                          onChange={(e) => setSelectedCourseId(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 focus:border-[#0F4C81] focus:outline-none"
                        >
                          {selectedCenter?.courses.map((course) => (
                            <option key={course.id} value={course.id}>
                              {course.name} — {course.tuition}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {selectedCenter && selectedCourse && (
                      <div className="rounded-xl bg-white p-3.5 text-xs border border-sky-100">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-[#0B2545]">
                            {selectedCourse.name}
                          </span>
                          <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-extrabold text-orange-600">
                            {selectedCourse.tuition}
                          </span>
                        </div>
                        <p className="mt-1.5 text-slate-600">{selectedCourse.summary}</p>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-teal-600" />
                            {selectedCenter.address}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-sky-600" />
                            {selectedCourse.duration} · {selectedCourse.schedule}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preferred time & notes */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Khung giờ thuận tiện nghe tư vấn
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      >
                        {PREFERRED_TIMES.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Ghi chú thêm về tính cách / mục tiêu cho bé
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="VD: Bé hơi nhút nhát, muốn học thử cuối tuần..."
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F4C81] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-500/20 hover:from-amber-600 hover:to-orange-600 disabled:opacity-60 transition-all"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Đang gửi thông tin...' : 'Gửi đăng ký tư vấn miễn phí'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Sidebar: Guarantees & Local Demo History */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
              <h3 className="text-base font-extrabold text-[#0B2545]">
                Cam kết khi đăng ký qua KidSkill Connect
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                  <span>
                    <strong className="text-slate-800">Miễn phí 100%:</strong> Không thu bất kỳ chi phí tư vấn hay đặt lịch nào.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <span>
                    <strong className="text-slate-800">Phản hồi nhanh 2–4 giờ:</strong> Gọi đúng khung giờ bạn chọn, không làm phiền.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />
                  <span>
                    <strong className="text-slate-800">Ưu tiên học thử:</strong> Hỗ trợ sắp lịch trải nghiệm thực tế cho bé trước khi quyết định.
                  </span>
                </li>
              </ul>
            </div>

            {!isFirebaseConfigured && recentLocal.length > 0 && (
              <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-5">
                <h3 className="text-sm font-extrabold text-amber-900">
                  Đơn đăng ký thử nghiệm gần đây (Local)
                </h3>
                <p className="mt-1 text-xs text-amber-800">
                  Hiển thị để bạn kiểm tra nhanh luồng lưu dữ liệu trên máy trước khi kết nối Firebase ở Bước 4.
                </p>
                <div className="mt-3 space-y-2">
                  {recentLocal.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white p-3 text-xs border border-amber-200/70"
                    >
                      <p className="font-bold text-slate-800">
                        {item.parentName} · {item.phone}
                      </p>
                      <p className="mt-0.5 text-slate-600">{item.centerName}</p>
                      <p className="text-orange-600 font-semibold">{item.courseName}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Summary Table of All Centers & Courses */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-600">
                <BookOpen className="h-4 w-4" />
                Bảng đối chiếu nhanh
              </span>
              <h2 className="mt-1 text-xl font-extrabold text-[#0B2545] sm:text-2xl">
                Danh sách 10 Trung tâm & Các Khóa học TP.HCM
              </h2>
              <p className="text-xs text-slate-500">
                Bấm “Chọn đăng ký” ở bất kỳ khóa học nào để điền tự động vào bảng đăng ký phía trên.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={tableFilter}
                onChange={(e) => setTableFilter(e.target.value)}
                placeholder="Lọc nhanh trung tâm, khóa học..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs focus:border-[#0F4C81] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-extrabold uppercase tracking-wider text-slate-600">
                  <th className="px-4 py-3">Trung tâm</th>
                  <th className="px-4 py-3">Quận</th>
                  <th className="px-4 py-3">Khóa học</th>
                  <th className="px-4 py-3">Độ tuổi</th>
                  <th className="px-4 py-3">Học phí tham khảo</th>
                  <th className="px-4 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allCourseRows.map((row) => {
                  const isPicked =
                    row.centerId === selectedCenterId && row.courseId === selectedCourseId;
                  return (
                    <tr
                      key={`${row.centerId}-${row.courseId}`}
                      className={`transition-colors ${
                        isPicked ? 'bg-sky-50/70' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="px-4 py-3">
                        <p className="font-bold text-[#0B2545]">{row.centerShort}</p>
                        <p className="text-[11px] text-slate-500">{row.category}</p>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-slate-600">
                        {row.district}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-800">{row.courseName}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">{row.ageRange}</td>
                      <td className="px-4 py-3 font-bold text-orange-600">{row.tuition}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleQuickPickCourse(row.centerId, row.courseId)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                            isPicked
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#0F4C81] text-white hover:bg-[#0B3A63]'
                          }`}
                        >
                          {isPicked ? 'Đang chọn' : 'Chọn đăng ký'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
