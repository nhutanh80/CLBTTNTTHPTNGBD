export type PageId =
  | 'home'
  | 'about'
  | 'achievements'
  | 'events'
  | 'sharing'
  | 'join';

export type AchievementsTab = 'awards' | 'projects';
export type SharingTab = 'tips' | 'resources';

export const ACTIVITY_CATEGORIES = [
  'Workshop',
  'Offline',
  'Teambuilding',
  'Cuộc thi',
  'Thông báo',
] as const;

export type ActivityCategory = (typeof ACTIVITY_CATEGORIES)[number];

export interface ActivityItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: ActivityCategory;
  schoolYear: string;
  eventDate: string; // YYYY-MM-DD
  location: string;
  imageUrl: string;
  authorId: string;
  authorName: string;
  featured: boolean;
  source: 'cloud' | 'local' | 'seed';
  createdAtMs?: number;
}

export interface ActivityInput {
  title: string;
  summary: string;
  content: string;
  category: ActivityCategory;
  schoolYear: string;
  eventDate: string;
  location: string;
  imageUrl: string;
  featured: boolean;
}

export interface ClubConfig {
  registrationFormUrl: string;
  driveResourcesUrl: string;
  driveAlbumUrl: string;
  youtubeVideoUrl: string;
  email: string;
  fanpageUrl: string;
  zaloUrl: string;
  meetingSchedule: string;
  meetingRoom: string;
}

export interface AchievementItem {
  id: string;
  schoolYear: string;
  rank: 'Giải Nhất' | 'Giải Nhì' | 'Giải Ba' | 'Khuyến khích' | 'Bằng khen';
  competition: string;
  level: 'Cấp Tỉnh' | 'Cấp Quốc gia' | 'Khu vực' | 'Cấp Trường';
  recipient: string;
  className: string;
  note: string;
}

export type ProjectCategory =
  | 'C++/Python'
  | 'Web'
  | 'Canva/Poster'
  | 'Game học tập'
  | 'IoT';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  authors: string;
  schoolYear: string;
  stack: string;
  linkUrl: string;
  linkLabel: string;
  imageUrl: string;
}

export interface BoardMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  className: string;
  department: string;
  quote: string;
  accentTone: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  className: string;
  quote: string;
}

export interface EventAlbumItem {
  id: string;
  schoolYear: string;
  title: string;
  description: string;
  mediaType: 'Google Drive' | 'YouTube';
  url: string;
  itemCountLabel: string;
  coverUrl: string;
}

export interface TipArticle {
  id: string;
  title: string;
  category: 'Mẹo Tin học' | 'Ôn thi HSG' | 'Công cụ số & AI';
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  body: string[];
}

export interface ResourceFolder {
  id: string;
  subject: string;
  level: string;
  description: string;
  itemCount: string;
  updatedLabel: string;
  driveUrl: string;
  accessLabel: string;
}

export interface WeeklyScheduleSlot {
  id: string;
  day: string;
  time: string;
  group: string;
  room: string;
  topic: string;
}
