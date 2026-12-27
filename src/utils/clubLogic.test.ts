import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractYouTubeEmbedUrl,
  filterAchievements,
  filterActivities,
  filterProjects,
  formatDateVi,
  getLatestHighlights,
  isSamplePlaceholderUrl,
  toGoogleFormEmbedUrl,
  validateActivityInput,
} from './clubLogic';
import type { ActivityItem } from '../types/club';
import { ACHIEVEMENTS, PROJECTS, SEED_ACTIVITIES } from '../data/clubData';

test('validateActivityInput rejects empty required fields', () => {
  const errors = validateActivityInput({
    title: 'Hi',
    summary: 'Ngắn',
    content: 'Quá ngắn',
    category: 'Workshop',
    schoolYear: '25-26',
    eventDate: '',
    location: '',
    imageUrl: 'javascript:alert(1)',
    featured: false,
  });

  assert.ok(errors.title);
  assert.ok(errors.summary);
  assert.ok(errors.content);
  assert.ok(errors.schoolYear);
  assert.ok(errors.eventDate);
  assert.ok(errors.imageUrl);
});

test('validateActivityInput accepts valid club activity payload', () => {
  const errors = validateActivityInput({
    title: 'Workshop Thiết kế Web với HTML và CSS',
    summary: 'Buổi hướng dẫn học sinh khối 10 tự tay dựng trang giới thiệu bản thân.',
    content:
      'Trong buổi sinh hoạt chiều thứ Tư, các thành viên cùng thực hành Flexbox, Grid và xuất bản trang web tĩnh đầu tiên.',
    category: 'Workshop',
    schoolYear: '2025-2026',
    eventDate: '2026-12-20',
    location: 'Phòng Tin học 02 – Dãy B',
    imageUrl: '/src/assets/images/activity_workshop_code_1798337408931.jpg',
    featured: true,
  });

  assert.deepEqual(errors, {});
});

test('formatDateVi converts ISO date to DD/MM/YYYY', () => {
  assert.equal(formatDateVi('2026-11-07'), '07/11/2026');
  assert.equal(formatDateVi('invalid'), 'invalid');
});

test('getLatestHighlights prioritizes featured and newest items', () => {
  const custom: ActivityItem = {
    id: 'act-new',
    title: 'Hoạt động mới nhất',
    summary: 'Tóm tắt hoạt động mới nhất của CLB.',
    content: 'Nội dung chi tiết hoạt động mới nhất được thêm vào hệ thống.',
    category: 'Thông báo',
    schoolYear: '2025-2026',
    eventDate: '2026-12-25',
    location: 'Phòng Tin học 02',
    imageUrl: '',
    authorId: 'user-1',
    authorName: 'Minh Quân',
    featured: true,
    source: 'local',
    createdAtMs: 1798156800000,
  };

  const highlights = getLatestHighlights([...SEED_ACTIVITIES, custom], 3);
  assert.equal(highlights.length, 3);
  assert.equal(highlights[0].id, 'act-new');
});

test('filterActivities filters by category, schoolYear, and keyword', () => {
  const workshops = filterActivities(SEED_ACTIVITIES, 'Workshop', '2025-2026', 'Canva');
  assert.equal(workshops.length, 1);
  assert.equal(workshops[0].id, 'seed-design-poster-2026');
});

test('filterAchievements and filterProjects return accurate subsets', () => {
  const ach2025 = filterAchievements(ACHIEVEMENTS, '2025-2026');
  assert.ok(ach2025.length > 0);
  assert.ok(ach2025.every((a) => a.schoolYear === '2025-2026'));

  const iotProjects = filterProjects(PROJECTS, 'IoT', 'ESP32');
  assert.equal(iotProjects.length, 1);
  assert.equal(iotProjects[0].id, 'prj-2');
});

test('URL helpers normalize Google Forms and YouTube links safely', () => {
  assert.equal(
    toGoogleFormEmbedUrl('https://docs.google.com/forms/d/e/123/viewform'),
    'https://docs.google.com/forms/d/e/123/viewform?embedded=true'
  );
  assert.equal(
    toGoogleFormEmbedUrl('https://docs.google.com/forms/d/e/123/viewform?embedded=true'),
    'https://docs.google.com/forms/d/e/123/viewform?embedded=true'
  );
  assert.equal(isSamplePlaceholderUrl('https://docs.google.com/forms/d/e/1FAIpQLScExample/viewform'), true);
  assert.equal(
    extractYouTubeEmbedUrl('https://www.youtube.com/watch?v=aqz-KE-bpKQ'),
    'https://www.youtube.com/embed/aqz-KE-bpKQ'
  );
  assert.equal(
    extractYouTubeEmbedUrl('https://youtu.be/aqz-KE-bpKQ'),
    'https://www.youtube.com/embed/aqz-KE-bpKQ'
  );
  assert.equal(extractYouTubeEmbedUrl('https://example.com/not-youtube'), null);
});
