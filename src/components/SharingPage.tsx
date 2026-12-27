import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, FolderOpen, Search } from 'lucide-react';
import { RESOURCE_FOLDERS, TIP_ARTICLES } from '../data/clubData';
import type { ClubConfig, SharingTab, TipArticle } from '../types/club';
import { filterResources, filterTips, formatDateVi } from '../utils/clubLogic';

interface SharingPageProps {
  activeTab: SharingTab;
  config: ClubConfig;
  onTabChange: (tab: SharingTab) => void;
  onOpenTip: (article: TipArticle) => void;
}

const TIP_CATEGORIES: (TipArticle['category'] | 'Tất cả')[] = [
  'Tất cả',
  'Mẹo Tin học',
  'Ôn thi HSG',
  'Công cụ số & AI',
];

export function SharingPage({
  activeTab,
  config,
  onTabChange,
  onOpenTip,
}: SharingPageProps) {
  const [selectedTipCat, setSelectedTipCat] = useState<
    TipArticle['category'] | 'Tất cả'
  >('Tất cả');
  const [resourceQuery, setResourceQuery] = useState('');

  const filteredTips = useMemo(
    () => filterTips(TIP_ARTICLES, selectedTipCat),
    [selectedTipCat]
  );

  const filteredResources = useMemo(
    () => filterResources(RESOURCE_FOLDERS, resourceQuery),
    [resourceQuery]
  );

  return (
    <div className="animate-view-enter">
      {/* Page Header */}
      <section className="bg-slate-950 text-white tech-grid-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <p className="text-sm font-medium text-sky-300">Góc chia sẻ</p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Kinh nghiệm học tập và kho tài liệu chọn lọc
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed max-w-2xl">
            Tổng hợp mẹo học Tin học, bí quyết ôn thi, cách khai thác công cụ số
            & AI hiệu quả cùng các thư mục Google Drive (chế độ chỉ xem) về C++,
            Python, HTML/CSS và Tin học văn phòng.
          </p>

          <div
            role="tablist"
            aria-label="Phân mục Góc chia sẻ"
            className="mt-8 inline-flex flex-wrap gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tips'}
              onClick={() => onTabChange('tips')}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'tips'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              5.1 Kinh nghiệm & Thủ thuật
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'resources'}
              onClick={() => onTabChange('resources')}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'resources'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              5.2 Tài liệu học tập
            </button>
          </div>
        </div>
      </section>

      {activeTab === 'tips' ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg">
              {TIP_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedTipCat(cat)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedTipCat === cat
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-600 tabular-nums">
              {filteredTips.length} bài viết chia sẻ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTips.map((article) => (
              <article
                key={article.id}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center flex-wrap gap-2 text-xs text-slate-500 font-medium">
                    <span className="text-blue-700">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {formatDateVi(article.date)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-bold text-slate-950 leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 font-medium">
                    Viết bởi {article.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenTip(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Đọc bài viết
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-950 tracking-tight">
                Thư mục Google Drive (quyền chỉ xem)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Chọn chủ đề để mở tài liệu trực tiếp trên Google Drive.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="resource-search" className="sr-only">
                  Tìm kiếm tài liệu học tập
                </label>
                <input
                  id="resource-search"
                  type="search"
                  value={resourceQuery}
                  onChange={(e) => setResourceQuery(e.target.value)}
                  placeholder="Tìm C++, Python, HTML..."
                  className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <a
                href={config.driveResourcesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Mở Drive tổng
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {filteredResources.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
              <p className="text-base font-semibold text-slate-900">
                Không tìm thấy thư mục tài liệu phù hợp
              </p>
              <button
                type="button"
                onClick={() => setResourceQuery('')}
                className="mt-4 px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
              >
                Xem toàn bộ thư mục
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((folder) => (
                <article
                  key={folder.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                        <FolderOpen className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-slate-500">
                        {folder.accessLabel} · {folder.updatedLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-950 leading-snug">
                      {folder.subject}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-blue-700">
                      {folder.level}
                    </p>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {folder.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {folder.itemCount}
                    </span>
                    <a
                      href={folder.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                    >
                      Mở thư mục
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
