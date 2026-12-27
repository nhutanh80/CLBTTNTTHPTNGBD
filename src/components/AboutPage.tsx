import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  BOARD_MEMBERS,
  CLUB_DOMAINS,
  CLUB_IMAGES,
  FAQ_ITEMS,
} from '../data/clubData';
import { ClubImage } from './ClubImage';

export function AboutPage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="animate-view-enter">
      {/* Page Intro */}
      <section className="bg-slate-950 text-white tech-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <p className="text-sm font-medium text-sky-300">Giới thiệu</p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Nơi thế hệ học sinh yêu công nghệ gặp gỡ và trưởng thành
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
            Tìm hiểu câu chuyện hình thành, bốn lĩnh vực hoạt động chính, Ban
            chủ nhiệm nhiệm kỳ hiện tại và những câu hỏi thường gặp dành cho tân
            thành viên.
          </p>
        </div>
      </section>

      {/* Origin Story, Vision & Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-blue-700">Câu chuyện hình thành</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Từ nhóm nhỏ ôn thi thuật toán đến cộng đồng sáng tạo toàn trường
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              CLB TIN HỌC - TRÍ TUỆ NHÂN TẠO TRƯỜNG THPT NGUYỄN TRÃI - BÌNH DƯƠNG khởi đầu
              từ một nhóm học sinh cùng ngồi lại sau giờ học để chia sẻ bài tập
              Pascal/C++ và hỗ trợ nhau ôn thi học sinh giỏi. Nhận thấy nhiều bạn
              có hứng thú với thiết kế, làm web và phần cứng nhưng chưa có môi
              trường thực hành chung
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-200">
              <div>
                <h3 className="text-base font-bold text-slate-950">Tầm nhìn</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Trở thành câu lạc bộ học thuật – công nghệ uy tín, nơi mỗi học
                  sinh đều có cơ hội tiếp cận kiến thức số thiết thực và hiện
                  đại ngay trong bậc THPT.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-950">Sứ mệnh</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Xây dựng thói quen tự học, tư duy giải quyết vấn đề và tinh
                  thần đồng đội thông qua workshop, dự án cộng đồng và các sân
                  chơi công nghệ lành mạnh.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <ClubImage
                src={CLUB_IMAGES.workshopCode}
                alt="Các thành viên CLB Tin Học cùng thảo luận giải thuật"
                fallbackTitle="Sinh hoạt chuyên môn tại phòng máy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Domains */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-700">Lĩnh vực hoạt động</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Bốn mảng chuyên môn song hành
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLUB_DOMAINS.map((domain) => (
              <div
                key={domain.index}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                    {domain.index}.
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-slate-950 tracking-tight">
                    {domain.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {domain.description}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-200 text-xs font-medium text-slate-500 font-mono">
                  {domain.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Board */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-blue-700">Cơ cấu tổ chức</p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Ban chủ nhiệm nhiệm kỳ 2025–2026
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BOARD_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-base shrink-0 ${member.accentTone}`}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-slate-950 leading-tight truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Lớp {member.className}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm font-semibold text-blue-700">
                  {member.role}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {member.department}
                </p>

                <blockquote className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed italic">
                  “{member.quote}”
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ for New Students */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center mb-10">
            <p className="text-sm font-medium text-blue-700">Giải đáp thắc mắc</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Câu hỏi thường gặp cho học sinh mới
            </h2>
          </div>

          <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden bg-slate-50">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-950 leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed animate-view-enter">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
