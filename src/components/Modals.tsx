import { useEffect, useState, type FormEvent } from 'react';
import { LogIn, LogOut, MapPin, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { IMAGE_PRESETS } from '../data/clubData';
import {
  ACTIVITY_CATEGORIES,
  type ActivityCategory,
  type ActivityInput,
  type ActivityItem,
  type ClubConfig,
  type TipArticle,
} from '../types/club';
import {
  ACTIVITY_LIMITS,
  formatDateVi,
  validateActivityInput,
} from '../utils/clubLogic';
import { isClubAdmin } from '../lib/firebase';
import { ClubImage } from './ClubImage';

interface ActivityDetailModalProps {
  item: ActivityItem | null;
  onClose: () => void;
}

export function ActivityDetailModal({ item, onClose }: ActivityDetailModalProps) {
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="activity-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-slate-900">
          <ClubImage
            src={item.imageUrl}
            alt={item.title}
            fallbackTitle={item.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng chi tiết hoạt động"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="text-blue-700">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {formatDateVi(item.eventDate)}
            </span>
            <span aria-hidden="true">·</span>
            <span>Năm học {item.schoolYear}</span>
            <span aria-hidden="true">·</span>
            <span>Đăng bởi {item.authorName}</span>
          </div>

          <h2
            id="activity-detail-title"
            className="mt-3 text-2xl font-bold text-slate-950 leading-snug"
          >
            {item.title}
          </h2>

          {item.location && (
            <p className="mt-2.5 text-sm text-slate-600 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <span>{item.location}</span>
            </p>
          )}

          <p className="mt-5 text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
            {item.summary}
          </p>

          <div className="mt-4 pt-4 border-t border-slate-100 space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
            {item.content}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ActivityComposerModalProps {
  open: boolean;
  editingItem: ActivityItem | null;
  currentUser: User | null;
  isSubmitting: boolean;
  submitError: string | null;
  onClose: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onSaveCloud: (input: ActivityInput, editingId?: string) => Promise<void>;
  onSaveLocal: (input: ActivityInput, editingId?: string) => void;
}

export function ActivityComposerModal({
  open,
  editingItem,
  currentUser,
  isSubmitting,
  submitError,
  onClose,
  onSignIn,
  onSignOut,
  onSaveCloud,
  onSaveLocal,
}: ActivityComposerModalProps) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<ActivityCategory>('Workshop');
  const [schoolYear, setSchoolYear] = useState('2025-2026');
  const [eventDate, setEventDate] = useState('2026-12-26');
  const [location, setLocation] = useState('Phòng Tin học 02 – Dãy B');
  const [imageUrl, setImageUrl] = useState<string>(IMAGE_PRESETS[1].url);
  const [featured, setFeatured] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    if (editingItem) {
      setTitle(editingItem.title);
      setSummary(editingItem.summary);
      setContent(editingItem.content);
      setCategory(editingItem.category);
      setSchoolYear(editingItem.schoolYear);
      setEventDate(editingItem.eventDate);
      setLocation(editingItem.location);
      setImageUrl(editingItem.imageUrl || IMAGE_PRESETS[1].url);
      setFeatured(editingItem.featured);
    } else {
      setTitle('');
      setSummary('');
      setContent('');
      setCategory('Workshop');
      setSchoolYear('2025-2026');
      setEventDate(new Date().toISOString().slice(0, 10));
      setLocation('Phòng Tin học 02 – Dãy B');
      setImageUrl(IMAGE_PRESETS[1].url);
      setFeatured(false);
    }
    setErrors({});
  }, [open, editingItem]);

  if (!open) return null;

  const isAdmin = isClubAdmin(currentUser);

  const handleSubmit = async (
    mode: 'cloud' | 'local',
    e: FormEvent | React.MouseEvent
  ) => {
    e.preventDefault();
    const payload: ActivityInput = {
      title,
      summary,
      content,
      category,
      schoolYear,
      eventDate,
      location,
      imageUrl,
      featured,
    };
    const nextErrors = validateActivityInput(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (mode === 'cloud') {
      await onSaveCloud(payload, editingItem?.id);
    } else {
      onSaveLocal(payload, editingItem?.id);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="composer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-2xl w-full max-h-[92vh] overflow-y-auto border border-slate-200 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4 z-10">
          <h2
            id="composer-modal-title"
            className="text-lg font-bold text-slate-950"
          >
            {editingItem ? 'Chỉnh sửa hoạt động' : 'Đăng hoạt động mới'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu đăng hoạt động"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={(e) =>
            handleSubmit(currentUser && editingItem?.source !== 'local' ? 'cloud' : 'local', e)
          }
          className="p-6 space-y-4"
        >
          {/* Cloud Auth Bar */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-600 leading-relaxed">
              {currentUser ? (
                <span>
                  Đã đăng nhập Google:{' '}
                  <strong className="text-slate-900">
                    {currentUser.displayName || currentUser.email}
                  </strong>
                  . Bài đăng sẽ được đồng bộ chung lên máy chủ CLB.
                </span>
              ) : (
                <span>
                  Đăng nhập Google để lưu bài viết dùng chung trên toàn hệ thống,
                  hoặc chọn lưu cục bộ trên trình duyệt này.
                </span>
              )}
            </div>
            {currentUser ? (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Đăng xuất
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-md whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                Đăng nhập Google
              </button>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-2.5 text-sm"
            >
              {submitError}
            </div>
          )}

          <div>
            <label
              htmlFor="act-title"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Tiêu đề hoạt động
            </label>
            <input
              id="act-title"
              type="text"
              maxLength={ACTIVITY_LIMITS.titleMax}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: Workshop Thực hành Python cơ bản tuần 12"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-700">{errors.title}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="act-summary"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Tóm tắt ngắn
            </label>
            <textarea
              id="act-summary"
              rows={2}
              maxLength={ACTIVITY_LIMITS.summaryMax}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Một đến hai câu mô tả điểm nổi bật hiển thị ngoài thẻ bài..."
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
            />
            {errors.summary && (
              <p className="mt-1 text-xs text-red-700">{errors.summary}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="act-content"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Nội dung chi tiết
            </label>
            <textarea
              id="act-content"
              rows={5}
              maxLength={ACTIVITY_LIMITS.contentMax}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Chia sẻ diễn biến buổi hoạt động, kết quả đạt được, số lượng thành viên tham gia..."
              className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
            />
            {errors.content && (
              <p className="mt-1 text-xs text-red-700">{errors.content}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="act-category"
                className="block text-sm font-semibold text-slate-800 mb-1"
              >
                Phân loại
              </label>
              <select
                id="act-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ActivityCategory)}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {ACTIVITY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="act-date"
                className="block text-sm font-semibold text-slate-800 mb-1"
              >
                Ngày diễn ra
              </label>
              <input
                id="act-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.eventDate && (
                <p className="mt-1 text-xs text-red-700">{errors.eventDate}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="act-year"
                className="block text-sm font-semibold text-slate-800 mb-1"
              >
                Năm học
              </label>
              <input
                id="act-year"
                type="text"
                value={schoolYear}
                onChange={(e) => setSchoolYear(e.target.value)}
                placeholder="2025-2026"
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg font-mono focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              {errors.schoolYear && (
                <p className="mt-1 text-xs text-red-700">{errors.schoolYear}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="act-location"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Địa điểm
            </label>
            <input
              id="act-location"
              type="text"
              maxLength={ACTIVITY_LIMITS.locationMax}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Phòng Tin học 02 – Dãy B"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {errors.location && (
              <p className="mt-1 text-xs text-red-700">{errors.location}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="act-image"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Đường dẫn hình ảnh minh họa
            </label>
            <input
              id="act-image"
              type="text"
              maxLength={ACTIVITY_LIMITS.imageUrlMax}
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... hoặc chọn ảnh gợi ý bên dưới"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {errors.imageUrl && (
              <p className="mt-1 text-xs text-red-700">{errors.imageUrl}</p>
            )}

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {IMAGE_PRESETS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setImageUrl(preset.url)}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors cursor-pointer ${
                    imageUrl === preset.url
                      ? 'bg-blue-50 border-blue-600 text-blue-800 font-medium'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {imageUrl && (
              <div className="mt-3 aspect-[16/7] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-900">
                <ClubImage
                  src={imageUrl}
                  alt="Xem trước ảnh hoạt động"
                  fallbackTitle="Xem trước hình ảnh"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {(isAdmin || editingItem?.source === 'local' || !currentUser) && (
            <label className="flex items-center gap-2.5 text-sm text-slate-700 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-blue-700 rounded"
              />
              <span>Ghim làm điểm nhấn mới nhất trên Trang chủ</span>
            </label>
          )}

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Hủy
            </button>

            {(!currentUser || editingItem?.source === 'local') && (
              <button
                type="button"
                onClick={(e) => handleSubmit('local', e)}
                disabled={isSubmitting}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {editingItem ? 'Lưu thay đổi cục bộ' : 'Đăng bài (lưu cục bộ)'}
              </button>
            )}

            {currentUser && editingItem?.source !== 'local' && (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {isSubmitting
                  ? 'Đang lưu...'
                  : editingItem
                    ? 'Cập nhật bài viết'
                    : 'Đăng lên hệ thống CLB'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

interface TipReaderModalProps {
  article: TipArticle | null;
  onClose: () => void;
}

export function TipReaderModal({ article, onClose }: TipReaderModalProps) {
  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tip-reader-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-6 sm:p-8 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="text-blue-700">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {formatDateVi(article.date)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bài viết"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="tip-reader-title"
          className="mt-3 text-2xl font-bold text-slate-950 leading-snug"
        >
          {article.title}
        </h2>
        <p className="mt-1.5 text-xs text-slate-500">
          Chia sẻ bởi {article.author}
        </p>

        <div className="mt-6 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Đóng bài viết
          </button>
        </div>
      </div>
    </div>
  );
}

interface ConfigModalProps {
  open: boolean;
  config: ClubConfig;
  isSaving: boolean;
  onClose: () => void;
  onSave: (nextConfig: ClubConfig) => Promise<void>;
}

export function ConfigModal({
  open,
  config,
  isSaving,
  onClose,
  onSave,
}: ConfigModalProps) {
  const [draft, setDraft] = useState<ClubConfig>(config);

  useEffect(() => {
    if (open) setDraft(config);
  }, [open, config]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSave(draft);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-6 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <h2 id="config-modal-title" className="text-lg font-bold text-slate-950">
            Cập nhật liên kết & thông tin CLB
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ cấu hình"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-sm">
          {[
            { key: 'registrationFormUrl' as const, label: 'Đường dẫn Google Forms đăng ký' },
            { key: 'driveResourcesUrl' as const, label: 'Link thư mục Drive tài liệu chung' },
            { key: 'driveAlbumUrl' as const, label: 'Link thư mục Drive album ảnh' },
            { key: 'youtubeVideoUrl' as const, label: 'Link video YouTube giới thiệu' },
            { key: 'email' as const, label: 'Email chính thức' },
            { key: 'fanpageUrl' as const, label: 'Link Facebook Fanpage' },
            { key: 'zaloUrl' as const, label: 'Link nhóm Zalo CLB' },
            { key: 'meetingSchedule' as const, label: 'Lịch sinh hoạt định kỳ' },
            { key: 'meetingRoom' as const, label: 'Phòng máy / địa điểm' },
          ].map((field) => (
            <div key={field.key}>
              <label
                htmlFor={`cfg-${field.key}`}
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                {field.label}
              </label>
              <input
                id={`cfg-${field.key}`}
                type="text"
                value={draft[field.key]}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, [field.key]: e.target.value }))
                }
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          ))}

          <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg cursor-pointer"
            >
              {isSaving ? 'Đang lưu...' : 'Lưu cấu hình'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
