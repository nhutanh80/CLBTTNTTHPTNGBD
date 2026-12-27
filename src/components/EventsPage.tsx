import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  Video,
  FolderOpen,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { EVENT_ALBUMS, TESTIMONIALS } from '../data/clubData';
import {
  ACTIVITY_CATEGORIES,
  type ActivityCategory,
  type ActivityItem,
  type ClubConfig,
} from '../types/club';
import {
  extractYouTubeEmbedUrl,
  filterActivities,
  formatDateVi,
  isSamplePlaceholderUrl,
} from '../utils/clubLogic';
import { isClubAdmin } from '../lib/firebase';
import { ClubImage } from './ClubImage';

interface EventsPageProps {
  activities: ActivityItem[];
  config: ClubConfig;
  currentUser: User | null;
  cloudError: string | null;
  isLoadingCloud: boolean;
  onOpenActivity: (item: ActivityItem) => void;
  onOpenComposer: (item?: ActivityItem) => void;
  onDeleteActivity: (item: ActivityItem) => void;
}

export function EventsPage({
  activities,
  config,
  currentUser,
  cloudError,
  isLoadingCloud,
  onOpenActivity,
  onOpenComposer,
  onDeleteActivity,
}: EventsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    ActivityCategory | 'Tất cả'
  >('Tất cả');
  const [selectedYear, setSelectedYear] = useState<string>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(activities.map((a) => a.schoolYear))).sort(
      (a, b) => b.localeCompare(a)
    );
    return ['Tất cả', ...years];
  }, [activities]);

  const filteredActivities = useMemo(
    () => filterActivities(activities, selectedCategory, selectedYear, searchQuery),
    [activities, selectedCategory, selectedYear, searchQuery]
  );

  const canManageItem = (item: ActivityItem): boolean => {
    if (item.source === 'local') return true;
    if (item.source === 'cloud' && currentUser) {
      return isClubAdmin(currentUser) || item.authorId === currentUser.uid;
    }
    return false;
  };

  const embedVideoUrl =
    !isSamplePlaceholderUrl(config.youtubeVideoUrl)
      ? extractYouTubeEmbedUrl(config.youtubeVideoUrl)
      : null;

  return (
    <div className="animate-view-enter">
      {/* Page Header */}
      <section className="bg-slate-950 text-white tech-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-300">Kỉ niệm & Sự kiện</p>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Nhật ký hoạt động và khoảnh khắc CLB
              </h1>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Cập nhật các buổi workshop, offline phòng máy, cuộc thi và hoạt
                động gắn kết. Ban chủ nhiệm và thành viên có thể đăng bài viết
                kèm tiêu đề, nội dung và hình ảnh ngay tại đây.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenComposer()}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Đăng hoạt động mới
            </button>
          </div>
        </div>
      </section>

      {/* Activities Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        {cloudError && (
          <div
            role="status"
            className="mb-6 bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-4 py-3 text-sm"
          >
            {cloudError}
          </div>
        )}

        {/* Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
            {(['Tất cả', ...ACTIVITY_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <label htmlFor="event-year-select" className="sr-only">
              Lọc theo năm học
            </label>
            <select
              id="event-year-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === 'Tất cả' ? 'Tất cả năm học' : `Năm học ${yr}`}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="event-search" className="sr-only">
                Tìm kiếm hoạt động
              </label>
              <input
                id="event-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tiêu đề, nội dung..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mb-6 text-sm text-slate-600">
          <p className="tabular-nums">
            {isLoadingCloud
              ? 'Đang đồng bộ danh sách hoạt động...'
              : `Hiển thị ${filteredActivities.length} hoạt động`}
          </p>
        </div>

        {filteredActivities.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="text-base font-semibold text-slate-900">
              Chưa có hoạt động nào khớp bộ lọc
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Bạn có thể xóa bộ lọc hoặc đăng ngay hoạt động mới cho câu lạc bộ.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Tất cả');
                  setSelectedYear('Tất cả');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Xóa bộ lọc
              </button>
              <button
                type="button"
                onClick={() => onOpenComposer()}
                className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
              >
                Đăng hoạt động mới
              </button>
            </div>
          </div>
        ) : (
          <div
            data-testid="activities-list"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredActivities.map((item) => {
              const manageable = canManageItem(item);
              return (
                <article
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <ClubImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center flex-wrap gap-2 text-xs text-slate-500 font-medium">
                      <span className="text-blue-700">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {formatDateVi(item.eventDate)}
                      </span>
                      {item.source === 'local' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-amber-700">Lưu cục bộ</span>
                        </>
                      )}
                      {item.source === 'cloud' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700">Đã đồng bộ</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold text-slate-950 leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                      {item.summary}
                    </p>

                    {item.location && (
                      <p className="mt-3 text-xs text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.location}</span>
                      </p>
                    )}

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenActivity(item)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer"
                      >
                        Xem bài viết
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      {manageable && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            aria-label={`Chỉnh sửa "${item.title}"`}
                            onClick={() => onOpenComposer(item)}
                            className="p-2 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Xóa "${item.title}"`}
                            onClick={() => onDeleteActivity(item)}
                            className="p-2 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Media Albums from Drive / YouTube */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-blue-700">Thư viện tư liệu</p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Album ảnh & video theo năm học
              </h2>
            </div>
            <a
              href={config.driveAlbumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              Mở thư mục Drive tổng
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {embedVideoUrl && (
            <div className="mb-10 aspect-video max-w-4xl mx-auto rounded-xl overflow-hidden border border-slate-200 bg-slate-950">
              <iframe
                src={embedVideoUrl}
                title="Video giới thiệu CLB Tin Học THPT Nguyễn Trãi"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {EVENT_ALBUMS.map((album) => (
              <article
                key={album.id}
                className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900">
                  <ClubImage
                    src={album.coverUrl}
                    alt={album.title}
                    fallbackTitle={album.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="font-mono tabular-nums">{album.schoolYear}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-blue-700">
                      {album.mediaType === 'YouTube' ? (
                        <Video className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {album.mediaType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{album.itemCountLabel}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-950 leading-snug">
                    {album.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {album.description}
                  </p>
                  <a
                    href={album.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 self-start"
                  >
                    {album.mediaType === 'YouTube' ? 'Xem video' : 'Mở album Drive'}
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Member Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-blue-700">Góc cảm nhận</p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            Thành viên nói gì về câu lạc bộ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <p className="text-sm text-slate-700 leading-relaxed">
                “{item.quote}”
              </p>
              <footer className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-sm font-bold text-slate-950">{item.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {item.role} · {item.className}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
