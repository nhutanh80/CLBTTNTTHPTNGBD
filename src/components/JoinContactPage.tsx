import { useState, type FormEvent } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Settings,
} from 'lucide-react';
import {
  JOIN_BENEFITS,
  JOIN_CRITERIA,
  RECRUITMENT_STEPS,
  WEEKLY_SCHEDULE,
} from '../data/clubData';
import type { ClubConfig } from '../types/club';
import { isSamplePlaceholderUrl, toGoogleFormEmbedUrl } from '../utils/clubLogic';

interface JoinContactPageProps {
  config: ClubConfig;
  isAdmin: boolean;
  onOpenConfig: () => void;
}

export function JoinContactPage({
  config,
  isAdmin,
  onOpenConfig,
}: JoinContactPageProps) {
  const isPlaceholder = isSamplePlaceholderUrl(config.registrationFormUrl);
  const embedUrl = toGoogleFormEmbedUrl(config.registrationFormUrl);
  const [formTab, setFormTab] = useState<'embed' | 'preview'>(
    isPlaceholder ? 'preview' : 'embed'
  );

  // Quick interactive pre-registration form when using the default template
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState('Lập trình & Thuật toán');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handlePreviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setFormError('Vui lòng nhập họ và tên đầy đủ.');
      return;
    }
    if (!className.trim()) {
      setFormError('Vui lòng nhập lớp đang học (ví dụ: 10A2).');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setFormError('');
    setSubmittedSummary(
      `Đã ghi nhận thông tin mẫu của ${fullName.trim()} (${className.trim()}) đăng ký ${track}. Hãy mở Google Forms chính thức của CLB để hoàn tất nộp đơn.`
    );
  };

  return (
    <div className="animate-view-enter">
      {/* Page Header */}
      <section className="bg-slate-950 text-white tech-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-300">Tham gia & Liên hệ</p>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Đăng ký trở thành thành viên CLB Tin Học
              </h1>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Xem tiêu chí, quyền lợi, quy trình tuyển thành viên và điền biểu
                mẫu Google Forms trực tiếp ngay bên dưới.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={config.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Mở Google Forms
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenConfig}
                  className="inline-flex items-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Settings className="w-4 h-4" aria-hidden="true" />
                  Cập nhật liên kết
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Criteria & Benefits */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">
              Tiêu chí tham gia
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-700 leading-relaxed">
              {JOIN_CRITERIA.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 text-blue-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-950 tracking-tight">
              Quyền lợi thành viên
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-700 leading-relaxed">
              {JOIN_BENEFITS.map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 text-blue-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recruitment Process */}
        <div className="mt-14">
          <p className="text-sm font-medium text-blue-700">Quy trình tuyển thành viên</p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Bốn bước đơn giản để gia nhập
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RECRUITMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-6"
              >
                <span className="font-mono text-2xl font-semibold text-blue-700 tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Google Forms Section */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950 tracking-tight">
                    Đơn đăng ký tham gia CLB
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Đường dẫn Google Forms nhúng trực tiếp hoặc mở ở cửa sổ riêng.
                  </p>
                </div>

                <div className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start">
                  <button
                    type="button"
                    onClick={() => setFormTab('embed')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      formTab === 'embed'
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Google Forms nhúng
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormTab('preview')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      formTab === 'preview'
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Biểu mẫu nhanh
                  </button>
                </div>
              </div>

              {formTab === 'embed' ? (
                <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                  {isPlaceholder ? (
                    <div className="p-8 sm:p-10 text-center">
                      <h3 className="text-lg font-bold text-slate-950">
                        Sẵn sàng nhúng link Google Forms chính thức
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                        Hiện trang đang dùng đường dẫn Google Forms mẫu. Khi Ban
                        Chủ nhiệm đăng nhập quản trị và cập nhật đường dẫn thật
                        trong mục <strong>Cập nhật liên kết</strong>, biểu mẫu
                        Google Forms sẽ hiển thị trực tiếp ngay trong khung này.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={config.registrationFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                        >
                          Mở đường dẫn Google Forms
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setFormTab('preview')}
                          className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        >
                          Dùng biểu mẫu kiểm tra nhanh
                        </button>
                      </div>
                    </div>
                  ) : (
                    <iframe
                      src={embedUrl}
                      title="Google Forms đăng ký Câu lạc bộ Tin Học THPT Nguyễn Trãi"
                      className="w-full h-[680px] border-0 bg-white"
                      loading="lazy"
                    >
                      Đang tải Google Forms...
                    </iframe>
                  )}
                </div>
              ) : (
                <form
                  onSubmit={handlePreviewSubmit}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4"
                >
                  <p className="text-xs text-slate-500">
                    Biểu mẫu kiểm tra nhanh trước khi chuyển sang Google Forms chính thức của câu lạc bộ.
                  </p>

                  {formError && (
                    <div
                      role="alert"
                      className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg px-4 py-2.5"
                    >
                      {formError}
                    </div>
                  )}

                  {submittedSummary && (
                    <div
                      role="status"
                      className="bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm rounded-lg px-4 py-3 leading-relaxed"
                    >
                      {submittedSummary}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="join-fullname"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Họ và tên
                      </label>
                      <input
                        id="join-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nguyễn Văn An"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="join-class"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Lớp
                      </label>
                      <input
                        id="join-class"
                        type="text"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        placeholder="10A2"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="join-email"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Email liên hệ
                      </label>
                      <input
                        id="join-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="hocsinh@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="join-track"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Ban quan tâm
                      </label>
                      <select
                        id="join-track"
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        <option>Lập trình & Thuật toán</option>
                        <option>Canva & Thiết kế đồ họa</option>
                        <option>AI & Phần cứng IoT</option>
                        <option>Truyền thông & Nội dung số</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="join-note"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Mục tiêu hoặc điều bạn muốn học tại CLB
                    </label>
                    <textarea
                      id="join-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Chia sẻ ngắn gọn về sở thích công nghệ của bạn..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Kiểm tra thông tin đăng ký
                    </button>
                    <a
                      href={config.registrationFormUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                      Đi tới Google Forms chính thức
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Info & Schedule Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7">
                <h3 className="text-lg font-bold text-slate-950">
                  Thông tin liên hệ trực tiếp
                </h3>
                <ul className="mt-5 space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 mt-0.5 text-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">Phòng máy & Địa điểm</p>
                      <p className="text-slate-600 mt-0.5">{config.meetingRoom}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CalendarDays
                      className="w-4 h-4 mt-0.5 text-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">Lịch sinh hoạt cố định</p>
                      <p className="text-slate-600 mt-0.5">{config.meetingSchedule}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 mt-0.5 text-blue-700 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-slate-900">Email câu lạc bộ</p>
                      <a
                        href={`mailto:${config.email}`}
                        className="text-blue-700 hover:text-blue-800 break-all"
                      >
                        {config.email}
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col gap-2.5">
                  <a
                    href={config.fanpageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-2.5 bg-white border border-slate-200 hover:border-blue-300 rounded-lg text-sm font-medium text-slate-900 transition-colors"
                  >
                    <span>Facebook Fanpage CLB</span>
                    <ExternalLink className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  </a>
                  <a
                    href={config.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between px-4 py-2.5 bg-white border border-slate-200 hover:border-blue-300 rounded-lg text-sm font-medium text-slate-900 transition-colors"
                  >
                    <span>Nhóm Zalo hỗ trợ tân thành viên</span>
                    <ExternalLink className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="text-base font-bold text-slate-950 mb-4">
                  Chi tiết khung giờ sinh hoạt
                </h3>
                <div className="space-y-3">
                  {WEEKLY_SCHEDULE.map((slot) => (
                    <div
                      key={slot.id}
                      className="pb-3 border-b border-slate-100 last:pb-0 last:border-0"
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-semibold text-slate-900">
                          {slot.day}
                        </span>
                        <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                          {slot.time}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{slot.group}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
