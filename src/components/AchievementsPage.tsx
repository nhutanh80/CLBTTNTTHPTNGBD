import { useMemo, useState } from 'react';
import { Award, ExternalLink, Search } from 'lucide-react';
import { ACHIEVEMENTS, PROJECTS } from '../data/clubData';
import type { AchievementsTab, ProjectCategory } from '../types/club';
import { filterAchievements, filterProjects } from '../utils/clubLogic';
import { ClubImage } from './ClubImage';

interface AchievementsPageProps {
  activeTab: AchievementsTab;
  onTabChange: (tab: AchievementsTab) => void;
}

const PROJECT_CATEGORIES: (ProjectCategory | 'Tất cả')[] = [
  'Tất cả',
  'C++/Python',
  'Web',
  'Canva/Poster',
  'Game học tập',
  'IoT',
];

const SCHOOL_YEARS = ['Tất cả', '2025-2026', '2024-2025', '2023-2024'];

export function AchievementsPage({
  activeTab,
  onTabChange,
}: AchievementsPageProps) {
  const [selectedYear, setSelectedYear] = useState<string>('Tất cả');
  const [selectedProjectCat, setSelectedProjectCat] = useState<
    ProjectCategory | 'Tất cả'
  >('Tất cả');
  const [projectSearch, setProjectSearch] = useState('');

  const filteredAwards = useMemo(
    () => filterAchievements(ACHIEVEMENTS, selectedYear),
    [selectedYear]
  );

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, selectedProjectCat, projectSearch),
    [selectedProjectCat, projectSearch]
  );

  return (
    <div className="animate-view-enter">
      {/* Page Header */}
      <section className="bg-slate-950 text-white tech-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <p className="text-sm font-medium text-sky-300">Thành quả & Dự án</p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Dấu ấn thi đấu và sản phẩm thực tế của thành viên
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
            Tổng hợp bảng vàng thành tích qua từng năm học cùng các dự án mã
            nguồn C++/Python, trang web, ấn phẩm đồ họa, game học tập và mô hình
            IoT.
          </p>

          {/* Subpage Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Phân mục Thành quả và Dự án"
            className="mt-8 inline-flex flex-wrap gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'awards'}
              onClick={() => onTabChange('awards')}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'awards'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              3.1 Bảng vàng thành tích
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'projects'}
              onClick={() => onTabChange('projects')}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              3.2 Sản phẩm & Dự án
            </button>
          </div>
        </div>
      </section>

      {activeTab === 'awards' ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">
                Bảng vàng thành tích theo năm học
              </h2>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                Hiển thị {filteredAwards.length} giải thưởng tiêu biểu
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
              {SCHOOL_YEARS.map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer font-mono tabular-nums ${
                    selectedYear === year
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-5">Năm học</th>
                    <th className="py-3.5 px-5">Danh hiệu</th>
                    <th className="py-3.5 px-5">Cuộc thi & Nội dung</th>
                    <th className="py-3.5 px-5">Cấp thi</th>
                    <th className="py-3.5 px-5">Tác giả / Đội thi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredAwards.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-4 px-5 font-mono text-slate-600 tabular-nums whitespace-nowrap align-top">
                        {item.schoolYear}
                      </td>
                      <td className="py-4 px-5 align-top whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                          <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                          {item.rank}
                        </span>
                      </td>
                      <td className="py-4 px-5 align-top">
                        <p className="font-semibold text-slate-950 leading-snug">
                          {item.competition}
                        </p>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {item.note}
                        </p>
                      </td>
                      <td className="py-4 px-5 text-slate-700 whitespace-nowrap align-top">
                        {item.level}
                      </td>
                      <td className="py-4 px-5 align-top">
                        <p className="font-medium text-slate-900">
                          {item.recipient}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 font-mono">
                          Lớp {item.className}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
              {PROJECT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedProjectCat(cat)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedProjectCat === cat
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="project-search" className="sr-only">
                Tìm kiếm dự án
              </label>
              <input
                id="project-search"
                type="search"
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                placeholder="Tìm dự án, tác giả, công nghệ..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <p className="text-sm text-slate-600 mb-6 tabular-nums">
            Tìm thấy {filteredProjects.length} sản phẩm & dự án
          </p>

          {filteredProjects.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
              <p className="text-base font-semibold text-slate-900">
                Không tìm thấy dự án phù hợp
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Thử đổi danh mục hoặc xóa từ khóa tìm kiếm để xem toàn bộ sản phẩm.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedProjectCat('Tất cả');
                  setProjectSearch('');
                }}
                className="mt-4 px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
              >
                Hiển thị tất cả dự án
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <ClubImage
                      src={project.imageUrl}
                      alt={project.title}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="text-blue-700">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {project.schoolYear}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-slate-950 leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {project.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                      <p>
                        <span className="font-semibold text-slate-900">
                          Tác giả:
                        </span>{' '}
                        {project.authors}
                      </p>
                      <p className="font-mono text-slate-500">{project.stack}</p>
                    </div>
                    <a
                      href={project.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors self-start"
                    >
                      {project.linkLabel}
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
