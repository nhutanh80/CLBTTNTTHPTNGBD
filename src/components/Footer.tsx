import { Mail, MapPin, ExternalLink, Clock } from 'lucide-react';
import type { ClubConfig, PageId } from '../types/club';

interface FooterProps {
  config: ClubConfig;
  onNavigate: (page: PageId) => void;
}

export function Footer({ config, onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-white tracking-tight">
              CLB TIN HỌC - TRÍ TUỆ NHÂN TẠO TRƯỜNG THPT NGUYỄN TRÃI - BÌNH DƯƠNG
            </p>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-md">
              Câu lạc bộ học thuật và sáng tạo công nghệ dành cho học sinh trường
              THPT Nguyễn Trãi – Bình Dương. Kết nối tư duy lập trình, thiết kế
              đồ họa, AI/IoT và truyền thông số.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white mb-4">Khám phá</p>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Trang chủ' },
                { id: 'about' as PageId, label: 'Giới thiệu CLB' },
                { id: 'achievements' as PageId, label: 'Thành quả & Dự án' },
                { id: 'events' as PageId, label: 'Kỉ niệm & Sự kiện' },
                { id: 'sharing' as PageId, label: 'Góc chia sẻ & Tài liệu' },
                { id: 'join' as PageId, label: 'Tham gia & Liên hệ' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white mb-4">Thông tin liên hệ</p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-sky-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${config.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {config.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-sky-400 shrink-0" aria-hidden="true" />
                <span>{config.meetingRoom}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-sky-400 shrink-0" aria-hidden="true" />
                <span>{config.meetingSchedule}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={config.fanpageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                Fanpage Facebook
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-slate-700" aria-hidden="true">
                ·
              </span>
              <a
                href={config.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                Nhóm Zalo CLB
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} CLB TIN HỌC - TRÍ TUỆ NHÂN TẠO TRƯỜNG THPT NGUYỄN TRÃI - BÌNH DƯƠNG
          </p>
          <p>Hoạt động học thuật & sáng tạo công nghệ học đường.</p>
        </div>
      </div>
    </footer>
  );
}
