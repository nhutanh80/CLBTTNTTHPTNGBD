import {
  ACTIVITY_CATEGORIES,
  type AchievementItem,
  type ActivityCategory,
  type ActivityInput,
  type ActivityItem,
  type ProjectCategory,
  type ProjectItem,
  type ResourceFolder,
  type TipArticle,
} from '../types/club';

// Synced verbatim with firebase-blueprint.json constraints
export const ACTIVITY_LIMITS = {
  titleMin: 4,
  titleMax: 140,
  summaryMin: 10,
  summaryMax: 320,
  contentMin: 20,
  contentMax: 5000,
  locationMax: 160,
  imageUrlMax: 600,
  schoolYearRegex: /^[0-9]{4}-[0-9]{4}$/,
  eventDateRegex: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/,
} as const;

export function isValidUrlOrLocalImage(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.length > ACTIVITY_LIMITS.imageUrlMax) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/src/assets/images/')
  );
}

export function validateActivityInput(input: ActivityInput): Record<string, string> {
  const errors: Record<string, string> = {};
  const title = input.title.trim();
  const summary = input.summary.trim();
  const content = input.content.trim();
  const location = input.location.trim();
  const schoolYear = input.schoolYear.trim();
  const eventDate = input.eventDate.trim();
  const imageUrl = input.imageUrl.trim();

  if (title.length < ACTIVITY_LIMITS.titleMin) {
    errors.title = `Tiêu đề cần ít nhất ${ACTIVITY_LIMITS.titleMin} ký tự.`;
  } else if (title.length > ACTIVITY_LIMITS.titleMax) {
    errors.title = `Tiêu đề không vượt quá ${ACTIVITY_LIMITS.titleMax} ký tự.`;
  }

  if (summary.length < ACTIVITY_LIMITS.summaryMin) {
    errors.summary = `Tóm tắt ngắn cần ít nhất ${ACTIVITY_LIMITS.summaryMin} ký tự.`;
  } else if (summary.length > ACTIVITY_LIMITS.summaryMax) {
    errors.summary = `Tóm tắt ngắn không vượt quá ${ACTIVITY_LIMITS.summaryMax} ký tự.`;
  }

  if (content.length < ACTIVITY_LIMITS.contentMin) {
    errors.content = `Nội dung chi tiết cần ít nhất ${ACTIVITY_LIMITS.contentMin} ký tự.`;
  } else if (content.length > ACTIVITY_LIMITS.contentMax) {
    errors.content = `Nội dung không vượt quá ${ACTIVITY_LIMITS.contentMax} ký tự.`;
  }

  if (!ACTIVITY_CATEGORIES.includes(input.category)) {
    errors.category = 'Vui lòng chọn phân loại hợp lệ.';
  }

  if (!ACTIVITY_LIMITS.schoolYearRegex.test(schoolYear)) {
    errors.schoolYear = 'Năm học theo định dạng YYYY-YYYY (ví dụ 2025-2026).';
  }

  if (!ACTIVITY_LIMITS.eventDateRegex.test(eventDate)) {
    errors.eventDate = 'Vui lòng chọn ngày diễn ra hợp lệ.';
  }

  if (location.length > ACTIVITY_LIMITS.locationMax) {
    errors.location = `Địa điểm không vượt quá ${ACTIVITY_LIMITS.locationMax} ký tự.`;
  }

  if (!isValidUrlOrLocalImage(imageUrl)) {
    errors.imageUrl = 'Đường dẫn ảnh cần bắt đầu bằng https://, http:// hoặc chọn ảnh có sẵn.';
  }

  return errors;
}

export function formatDateVi(isoDate: string): string {
  if (!ACTIVITY_LIMITS.eventDateRegex.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function sortActivitiesNewest(items: ActivityItem[]): ActivityItem[] {
  return [...items].sort((a, b) => {
    const dateDiff = b.eventDate.localeCompare(a.eventDate);
    if (dateDiff !== 0) return dateDiff;
    return (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0);
  });
}

export function getLatestHighlights(items: ActivityItem[], count = 3): ActivityItem[] {
  const sorted = sortActivitiesNewest(items);
  const featured = sorted.filter((item) => item.featured);
  const others = sorted.filter((item) => !item.featured);
  return [...featured, ...others].slice(0, count);
}

export function filterActivities(
  items: ActivityItem[],
  category: ActivityCategory | 'Tất cả',
  schoolYear: string,
  searchQuery: string
): ActivityItem[] {
  const q = searchQuery.trim().toLowerCase();
  return sortActivitiesNewest(items).filter((item) => {
    const matchCategory = category === 'Tất cả' || item.category === category;
    const matchYear = schoolYear === 'Tất cả' || item.schoolYear === schoolYear;
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.content.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    return matchCategory && matchYear && matchQuery;
  });
}

export function filterAchievements(
  items: AchievementItem[],
  schoolYear: string
): AchievementItem[] {
  return items.filter((item) => schoolYear === 'Tất cả' || item.schoolYear === schoolYear);
}

export function filterProjects(
  items: ProjectItem[],
  category: ProjectCategory | 'Tất cả',
  searchQuery: string
): ProjectItem[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchCategory = category === 'Tất cả' || item.category === category;
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.authors.toLowerCase().includes(q) ||
      item.stack.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });
}

export function filterTips(
  items: TipArticle[],
  category: TipArticle['category'] | 'Tất cả'
): TipArticle[] {
  return items.filter((item) => category === 'Tất cả' || item.category === category);
}

export function filterResources(
  items: ResourceFolder[],
  searchQuery: string
): ResourceFolder[] {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return items;
  return items.filter(
    (item) =>
      item.subject.toLowerCase().includes(q) ||
      item.level.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
  );
}

export function toGoogleFormEmbedUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.includes('embedded=true')) return trimmed;
  if (trimmed.includes('docs.google.com/forms')) {
    const separator = trimmed.includes('?') ? '&' : '?';
    return `${trimmed}${separator}embedded=true`;
  }
  return trimmed;
}

export function isSamplePlaceholderUrl(url: string): boolean {
  return url.includes('Example') || url.includes('example');
}

export function extractYouTubeEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{6,})/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{6,})/);
  if (shortMatch) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`;
  }
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{6,})/);
  if (embedMatch) {
    return `https://www.youtube.com/embed/${embedMatch[1]}`;
  }
  return null;
}

export function generateActivityDocId(): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `act_${Date.now()}_${randomPart}`;
}
