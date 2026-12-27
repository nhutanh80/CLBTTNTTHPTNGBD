import { ArrowRight, CalendarDays, MapPin, Plus } from 'lucide-react';
import { CLUB_IMAGES, KEY_STATS, WEEKLY_SCHEDULE } from '../data/clubData';
import type { ActivityItem, ClubConfig, PageId } from '../types/club';
import { formatDateVi } from '../utils/clubLogic';
import { ClubImage } from './ClubImage';

interface HomePageProps {
  highlights: ActivityItem[];
  config: ClubConfig;
  onNavigate: (page: PageId) => void;
  onOpenActivity: (item: ActivityItem) => void;
  onOpenComposer: () => void;
}

export function HomePage({
  highlights,
  config,
  onNavigate,
  onOpenActivity,
  onOpenComposer,
}: HomePageProps) {
  return (
    <div className="animate-view-enter">
      {/* Hero Banner */}
      <section className="relative bg-slate-950 text-white tech-grid-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-sky-300 tracking-wide">
                Trường THPT Nguyễn Trãi · Bình Dương
              </p>

              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.14] text-white">
                Câu lạc bộ
                <br />
                <span className="whitespace-nowrap">Tin Học</span> Nguyễn Trãi
              </h1>

              <p className="mt-4 text-lg sm:text-xl font-medium text-slate-200 leading-snug [text-wrap:balance]">
                Khơi nguồn tư duy thuật toán, kiến tạo sản phẩm số.
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Sân chơi học thuật dành cho học sinh yêu thích lập trình C++/Python,
                thiết kế đồ họa, AI/IoT và truyền thông số — nơi bạn biến ý tưởng
                thành sản phẩm thực tế ngay từ ghế nhà trường.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('join')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-300 focus-visible:outline-offset-2"
                >
                  Đăng ký tham gia
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
                >
                  Tìm hiểu thêm
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-stretch">
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <ClubImage
                  src={CLUB_IMAGES.heroLab}
                  alt="Không gian sinh hoạt thực hành tại phòng máy Câu lạc bộ Tin Học THPT Nguyễn Trãi"
                  fallbackTitle="Phòng Tin học 02 – THPT Nguyễn Trãi"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent pointer-events-none" />
                <p className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm text-slate-100 font-medium drop-shadow-sm">
                  Sinh hoạt định kỳ tại {config.meetingRoom}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Numbers Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {KEY_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-mono text-3xl sm:text-4xl font-semibold text-blue-700 tabular-nums tracking-tight">
                  {stat.value}
                </span>
                <span className="mt-1.5 text-sm text-slate-600 leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Short Introduction + Tech Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-700">Về chúng mình</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight leading-tight">
              Học qua dự án thật, đồng hành cùng bạn bè cùng đam mê
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              Được thành lập và duy trì bởi chính học sinh yêu công nghệ trường
              THPT Nguyễn Trãi – Bình Dương, câu lạc bộ hướng tới môi trường học
              tập cởi mở: người đi trước kèm người đi sau, kết hợp hài hòa giữa
              tư duy lập trình vững chắc và khả năng sáng tạo sản phẩm số.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-700">
              <span>Lập trình C++ & Python</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>Canva & Đồ họa</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>AI & IoT ESP32</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>Truyền thông số</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Latest Highlights */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-blue-700">Cập nhật mới</p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Ba điểm nhấn mới nhất
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenComposer}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Đăng hoạt động
              </button>
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Xem tất cả sự kiện
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {highlights.map((item) => (
              <article
                key={item.id}
                className="group bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <ClubImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="text-blue-700">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {formatDateVi(item.eventDate)}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-slate-950 leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                    {item.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenActivity(item)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer self-start"
                  >
                    Đọc chi tiết
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Schedule Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-blue-700">Lịch sinh hoạt</p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Thời gian gặp gỡ hằng tuần
            </h2>
          </div>
          <p className="text-sm text-slate-600 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
            <span>{config.meetingRoom}</span>
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {WEEKLY_SCHEDULE.map((slot) => (
            <div
              key={slot.id}
              className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start md:items-center"
            >
              <div className="md:col-span-3 flex items-center gap-2.5 text-sm font-semibold text-slate-950">
                <CalendarDays className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span>{slot.day}</span>
              </div>
              <div className="md:col-span-2 font-mono text-sm text-blue-700 tabular-nums font-medium">
                {slot.time}
              </div>
              <div className="md:col-span-3 text-sm font-semibold text-slate-900">
                {slot.group}
              </div>
              <div className="md:col-span-4 text-sm text-slate-600 leading-relaxed">
                {slot.topic}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-slate-950 text-white tech-grid-dark rounded-xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              Sẵn sàng bắt đầu hành trình công nghệ cùng CLB?
            </h3>
            <p className="mt-2 text-sm text-slate-300 max-w-xl leading-relaxed">
              Không yêu cầu biết code trước — chỉ cần bạn ham học hỏi và muốn
              tạo ra những sản phẩm thú vị cùng học sinh Nguyễn Trãi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('join')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Đi tới form đăng ký
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
