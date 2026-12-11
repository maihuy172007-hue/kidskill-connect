import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  HeartHandshake,
  Lock,
  RefreshCw,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Search,
  ClipboardCheck,
  CalendarCheck,
  Smile,
} from 'lucide-react';
import { POLICIES_DATA, FAQS_DATA } from '../data/mockData';

const POLICY_ICONS = {
  HeartHandshake,
  ShieldCheck,
  Lock,
  RefreshCw,
};

const SAFE_PROCESS_STEPS = [
  {
    step: '01',
    icon: Search,
    title: 'Tra cứu & So sánh',
    desc: 'Xem thông tin 10 trung tâm uy tín TP.HCM, đối chiếu độ tuổi, địa chỉ và học phí tham khảo minh bạch.',
  },
  {
    step: '02',
    icon: ClipboardCheck,
    title: 'Đăng ký tư vấn 0đ',
    desc: 'Chọn trung tâm, khóa học và để lại thông tin liên hệ. Không thu bất kỳ chi phí trung gian nào.',
  },
  {
    step: '03',
    icon: CalendarCheck,
    title: 'Trải nghiệm học thử',
    desc: 'Đặt lịch tham quan cơ sở vật chất và cho bé học thử trực tiếp để xem sự hứng thú thực tế.',
  },
  {
    step: '04',
    icon: Smile,
    title: 'Đồng hành cùng bé',
    desc: 'Ghi nhận phản hồi sau nhập học, hỗ trợ điều chỉnh lớp hoặc lịch học nếu bé cần thay đổi.',
  },
];

export default function PoliciesPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0B2545] via-[#0F4C81] to-teal-700 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-amber-200">
              <ShieldCheck className="h-4 w-4" />
              Minh bạch · An toàn · Miễn phí cho phụ huynh
            </span>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Chính Sách & Cam Kết Của KidSkill Connect
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-sky-100 sm:text-base">
              Mọi hoạt động kết nối giữa phụ huynh và trung tâm kỹ năng tại TP.HCM đều tuân thủ nguyên tắc minh bạch học phí, kiểm duyệt chất lượng nghiêm ngặt và bảo mật tuyệt đối dữ liệu gia đình.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Core Commitments */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {POLICIES_DATA.map((policy) => {
            const Icon = POLICY_ICONS[policy.icon] || ShieldCheck;
            return (
              <div
                key={policy.id}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-[#0F4C81] border border-sky-200">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#0B2545] sm:text-xl">
                      {policy.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-teal-700">{policy.summary}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                  {policy.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-step Safe Connection Process */}
      <section className="mt-16 bg-slate-50 py-16 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-teal-600">
              Quy trình rõ ràng
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
              4 bước kết nối an tâm cho phụ huynh
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SAFE_PROCESS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-black text-slate-200">{item.step}</span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B2545]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto mt-16 max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
            Giải đáp nhanh
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
            Câu hỏi thường gặp của phụ huynh
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS_DATA.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-[#0B2545] hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                      isOpen ? 'rotate-180 text-[#0F4C81]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-3xl bg-gradient-to-r from-amber-50 to-sky-50 border border-sky-200/80 p-8 text-center">
          <h3 className="text-xl font-extrabold text-[#0B2545]">
            Bạn cần tư vấn thêm về lộ trình kỹ năng cho bé?
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Đội ngũ KidSkill Connect sẵn sàng hỗ trợ chọn trung tâm phù hợp hoàn toàn miễn phí.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              to="/dang-ky-tu-van"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F4C81] px-5 py-3 text-sm font-bold text-white hover:bg-[#0B3A63] transition-colors"
            >
              Đến trang Đăng ký tư vấn
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/trung-tam"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:border-[#0F4C81]"
            >
              Xem 10 trung tâm TP.HCM
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
