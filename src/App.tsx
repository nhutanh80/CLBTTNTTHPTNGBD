import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AboutPage } from './components/AboutPage';
import { AchievementsPage } from './components/AchievementsPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EventsPage } from './components/EventsPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { JoinContactPage } from './components/JoinContactPage';
import {
  ActivityComposerModal,
  ActivityDetailModal,
  ConfigModal,
  TipReaderModal,
} from './components/Modals';
import { SharingPage } from './components/SharingPage';
import { DEFAULT_CLUB_CONFIG, SEED_ACTIVITIES } from './data/clubData';
import {
  auth,
  createCloudActivity,
  deleteCloudActivity,
  fetchCloudActivities,
  fetchClubConfig,
  isClubAdmin,
  saveClubConfig,
  signInWithGoogleAccount,
  signOutAccount,
  testConnection,
  updateCloudActivity,
} from './lib/firebase';
import type {
  AchievementsTab,
  ActivityInput,
  ActivityItem,
  ClubConfig,
  PageId,
  SharingTab,
  TipArticle,
} from './types/club';
import {
  generateActivityDocId,
  getLatestHighlights,
} from './utils/clubLogic';

const LOCAL_ACTIVITIES_KEY = 'nt_informatics_local_activities_v1';

function readLocalActivities(): ActivityItem[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_ACTIVITIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalActivities(items: ActivityItem[]): void {
  try {
    window.localStorage.setItem(LOCAL_ACTIVITIES_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [achievementsTab, setAchievementsTab] =
    useState<AchievementsTab>('awards');
  const [sharingTab, setSharingTab] = useState<SharingTab>('tips');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [config, setConfig] = useState<ClubConfig>(DEFAULT_CLUB_CONFIG);
  const [cloudActivities, setCloudActivities] = useState<ActivityItem[]>([]);
  const [localActivities, setLocalActivities] = useState<ActivityItem[]>(() =>
    typeof window !== 'undefined' ? readLocalActivities() : []
  );
  const [isLoadingCloud, setIsLoadingCloud] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);

  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(
    null
  );
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ActivityItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [selectedTip, setSelectedTip] = useState<TipArticle | null>(null);
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [isSavingConfig, setIsSavingConfig] = useState(false);

  useEffect(() => {
    void testConnection();

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    const loadPublicData = async () => {
      setIsLoadingCloud(true);
      try {
        const [items, remoteConfig] = await Promise.all([
          fetchCloudActivities(),
          fetchClubConfig(),
        ]);
        setCloudActivities(items);
        if (remoteConfig) {
          setConfig((prev) => ({
            ...prev,
            ...Object.fromEntries(
              Object.entries(remoteConfig).filter(([, value]) => Boolean(value))
            ),
          }));
        }
        setCloudError(null);
      } catch {
        setCloudError(
          'Hiện đang hiển thị dữ liệu mẫu của CLB. Kết nối đồng bộ sẽ tự thử lại khi sẵn sàng.'
        );
      } finally {
        setIsLoadingCloud(false);
      }
    };

    void loadPublicData();
    return unsubscribe;
  }, []);

  const allActivities = useMemo(() => {
    return [...cloudActivities, ...localActivities, ...SEED_ACTIVITIES];
  }, [cloudActivities, localActivities]);

  const highlights = useMemo(
    () => getLatestHighlights(allActivities, 3),
    [allActivities]
  );

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenComposer = (item?: ActivityItem) => {
    setEditingItem(item ?? null);
    setSubmitError(null);
    setComposerOpen(true);
  };

  const handleSignIn = async () => {
    try {
      setSubmitError(null);
      await signInWithGoogleAccount();
    } catch {
      setSubmitError('Không thể hoàn tất đăng nhập Google. Vui lòng thử lại.');
    }
  };

  const handleSignOut = async () => {
    await signOutAccount();
  };

  const handleSaveCloud = async (input: ActivityInput, editingId?: string) => {
    if (!currentUser) {
      setSubmitError('Vui lòng đăng nhập Google trước khi đăng lên hệ thống.');
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      if (editingId) {
        await updateCloudActivity(editingId, input, currentUser);
        setCloudActivities((prev) =>
          prev.map((item) =>
            item.id === editingId
              ? {
                  ...item,
                  ...input,
                  featured: isClubAdmin(currentUser)
                    ? input.featured
                    : item.featured,
                }
              : item
          )
        );
      } else {
        const created = await createCloudActivity(input, currentUser);
        setCloudActivities((prev) => [created, ...prev]);
      }
      setComposerOpen(false);
      setEditingItem(null);
    } catch {
      setSubmitError(
        'Không thể lưu bài viết lên máy chủ. Vui lòng kiểm tra quyền truy cập và thử lại.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveLocal = (input: ActivityInput, editingId?: string) => {
    if (editingId) {
      const updated = localActivities.map((item) =>
        item.id === editingId ? { ...item, ...input } : item
      );
      setLocalActivities(updated);
      writeLocalActivities(updated);
    } else {
      const newItem: ActivityItem = {
        id: generateActivityDocId(),
        title: input.title.trim(),
        summary: input.summary.trim(),
        content: input.content.trim(),
        category: input.category,
        schoolYear: input.schoolYear.trim(),
        eventDate: input.eventDate.trim(),
        location: input.location.trim(),
        imageUrl: input.imageUrl.trim(),
        authorId: 'local-user',
        authorName: currentUser?.displayName || 'Ban Biên tập (cục bộ)',
        featured: input.featured,
        source: 'local',
        createdAtMs: Date.now(),
      };
      const updated = [newItem, ...localActivities];
      setLocalActivities(updated);
      writeLocalActivities(updated);
    }
    setComposerOpen(false);
    setEditingItem(null);
  };

  const handleDeleteActivity = async (item: ActivityItem) => {
    if (item.source === 'local') {
      const updated = localActivities.filter((entry) => entry.id !== item.id);
      setLocalActivities(updated);
      writeLocalActivities(updated);
      return;
    }

    if (item.source === 'cloud' && currentUser) {
      try {
        await deleteCloudActivity(item.id);
        setCloudActivities((prev) => prev.filter((entry) => entry.id !== item.id));
      } catch {
        setCloudError('Không thể xóa bài viết này. Vui lòng thử lại sau.');
      }
    }
  };

  const handleSaveConfig = async (nextConfig: ClubConfig) => {
    if (!currentUser || !isClubAdmin(currentUser)) return;
    setIsSavingConfig(true);
    try {
      await saveClubConfig(nextConfig, currentUser);
      setConfig(nextConfig);
      setConfigModalOpen(false);
    } catch {
      setCloudError('Không thể lưu cấu hình liên kết mới.');
    } finally {
      setIsSavingConfig(false);
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Header
          activePage={activePage}
          mobileMenuOpen={mobileMenuOpen}
          onNavigate={handleNavigate}
          onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        />

        <main className="flex-1">
          {activePage === 'home' && (
            <HomePage
              highlights={highlights}
              config={config}
              onNavigate={handleNavigate}
              onOpenActivity={setSelectedActivity}
              onOpenComposer={() => handleOpenComposer()}
            />
          )}

          {activePage === 'about' && <AboutPage />}

          {activePage === 'achievements' && (
            <AchievementsPage
              activeTab={achievementsTab}
              onTabChange={setAchievementsTab}
            />
          )}

          {activePage === 'events' && (
            <EventsPage
              activities={allActivities}
              config={config}
              currentUser={currentUser}
              cloudError={cloudError}
              isLoadingCloud={isLoadingCloud}
              onOpenActivity={setSelectedActivity}
              onOpenComposer={handleOpenComposer}
              onDeleteActivity={handleDeleteActivity}
            />
          )}

          {activePage === 'sharing' && (
            <SharingPage
              activeTab={sharingTab}
              config={config}
              onTabChange={setSharingTab}
              onOpenTip={setSelectedTip}
            />
          )}

          {activePage === 'join' && (
            <JoinContactPage
              config={config}
              isAdmin={isClubAdmin(currentUser)}
              onOpenConfig={() => setConfigModalOpen(true)}
            />
          )}
        </main>

        <Footer config={config} onNavigate={handleNavigate} />

        <ActivityDetailModal
          item={selectedActivity}
          onClose={() => setSelectedActivity(null)}
        />

        <ActivityComposerModal
          open={composerOpen}
          editingItem={editingItem}
          currentUser={currentUser}
          isSubmitting={isSubmitting}
          submitError={submitError}
          onClose={() => {
            setComposerOpen(false);
            setEditingItem(null);
          }}
          onSignIn={handleSignIn}
          onSignOut={handleSignOut}
          onSaveCloud={handleSaveCloud}
          onSaveLocal={handleSaveLocal}
        />

        <TipReaderModal
          article={selectedTip}
          onClose={() => setSelectedTip(null)}
        />

        <ConfigModal
          open={configModalOpen}
          config={config}
          isSaving={isSavingConfig}
          onClose={() => setConfigModalOpen(false)}
          onSave={handleSaveConfig}
        />
      </div>
    </ErrorBoundary>
  );
}
