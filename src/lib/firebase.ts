import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  ACTIVITY_CATEGORIES,
  type ActivityInput,
  type ActivityItem,
  type ClubConfig,
} from '../types/club';
import { generateActivityDocId } from '../utils/clubLogic';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const BOOTSTRAPPED_ADMIN_EMAIL = 'nnhutanh80@gmail.com';

export function isClubAdmin(user: User | null): boolean {
  return Boolean(
    user && user.emailVerified && user.email === BOOTSTRAPPED_ADMIN_EMAIL
  );
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export async function signInWithGoogleAccount(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

export async function fetchCloudActivities(): Promise<ActivityItem[]> {
  const pathForList = 'activities';
  try {
    const q = query(
      collection(db, pathForList),
      where('category', 'in', [...ACTIVITY_CATEGORIES]),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      const createdAtVal = data.createdAt;
      const createdAtMs =
        createdAtVal && typeof createdAtVal.toMillis === 'function'
          ? createdAtVal.toMillis()
          : Date.now();
      return {
        id: docSnap.id,
        title: String(data.title ?? ''),
        summary: String(data.summary ?? ''),
        content: String(data.content ?? ''),
        category: data.category,
        schoolYear: String(data.schoolYear ?? '2025-2026'),
        eventDate: String(data.eventDate ?? ''),
        location: String(data.location ?? ''),
        imageUrl: String(data.imageUrl ?? ''),
        authorId: String(data.authorId ?? ''),
        authorName: String(data.authorName ?? 'Thành viên CLB'),
        featured: Boolean(data.featured),
        source: 'cloud',
        createdAtMs,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, pathForList);
  }
}

export async function createCloudActivity(
  input: ActivityInput,
  user: User
): Promise<ActivityItem> {
  const docId = generateActivityDocId();
  const pathForWrite = `activities/${docId}`;
  const authorName = (user.displayName || user.email?.split('@')[0] || 'Thành viên CLB').slice(0, 80);
  const canFeature = isClubAdmin(user) ? input.featured : false;

  const payload = {
    title: input.title.trim().slice(0, 140),
    summary: input.summary.trim().slice(0, 320),
    content: input.content.trim().slice(0, 5000),
    category: input.category,
    schoolYear: input.schoolYear.trim().slice(0, 9),
    eventDate: input.eventDate.trim().slice(0, 10),
    location: input.location.trim().slice(0, 160),
    imageUrl: input.imageUrl.trim().slice(0, 600),
    authorId: user.uid,
    authorName,
    featured: canFeature,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'activities', docId), payload);
    return {
      id: docId,
      title: payload.title,
      summary: payload.summary,
      content: payload.content,
      category: payload.category,
      schoolYear: payload.schoolYear,
      eventDate: payload.eventDate,
      location: payload.location,
      imageUrl: payload.imageUrl,
      authorId: payload.authorId,
      authorName: payload.authorName,
      featured: payload.featured,
      source: 'cloud',
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, pathForWrite);
  }
}

export async function updateCloudActivity(
  activityId: string,
  input: ActivityInput,
  user: User
): Promise<void> {
  const pathForUpdate = `activities/${activityId}`;
  const basePatch = {
    title: input.title.trim().slice(0, 140),
    summary: input.summary.trim().slice(0, 320),
    content: input.content.trim().slice(0, 5000),
    category: input.category,
    schoolYear: input.schoolYear.trim().slice(0, 9),
    eventDate: input.eventDate.trim().slice(0, 10),
    location: input.location.trim().slice(0, 160),
    imageUrl: input.imageUrl.trim().slice(0, 600),
    updatedAt: serverTimestamp(),
  };
  const patch = isClubAdmin(user)
    ? { ...basePatch, featured: input.featured }
    : basePatch;

  try {
    await updateDoc(doc(db, 'activities', activityId), patch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, pathForUpdate);
  }
}

export async function deleteCloudActivity(activityId: string): Promise<void> {
  const pathForDelete = `activities/${activityId}`;
  try {
    await deleteDoc(doc(db, 'activities', activityId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, pathForDelete);
  }
}

export async function fetchClubConfig(): Promise<ClubConfig | null> {
  const pathForGet = 'settings/clubConfig';
  try {
    const snap = await getDoc(doc(db, 'settings', 'clubConfig'));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      registrationFormUrl: String(data.registrationFormUrl ?? ''),
      driveResourcesUrl: String(data.driveResourcesUrl ?? ''),
      driveAlbumUrl: String(data.driveAlbumUrl ?? ''),
      youtubeVideoUrl: String(data.youtubeVideoUrl ?? ''),
      email: String(data.email ?? ''),
      fanpageUrl: String(data.fanpageUrl ?? ''),
      zaloUrl: String(data.zaloUrl ?? ''),
      meetingSchedule: String(data.meetingSchedule ?? ''),
      meetingRoom: String(data.meetingRoom ?? ''),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, pathForGet);
  }
}

export async function saveClubConfig(config: ClubConfig, user: User): Promise<void> {
  const pathForWrite = 'settings/clubConfig';
  const payload = {
    registrationFormUrl: config.registrationFormUrl.trim().slice(0, 500),
    driveResourcesUrl: config.driveResourcesUrl.trim().slice(0, 500),
    driveAlbumUrl: config.driveAlbumUrl.trim().slice(0, 500),
    youtubeVideoUrl: config.youtubeVideoUrl.trim().slice(0, 500),
    email: config.email.trim().slice(0, 120),
    fanpageUrl: config.fanpageUrl.trim().slice(0, 300),
    zaloUrl: config.zaloUrl.trim().slice(0, 300),
    meetingSchedule: config.meetingSchedule.trim().slice(0, 180),
    meetingRoom: config.meetingRoom.trim().slice(0, 160),
    updatedAt: serverTimestamp(),
    updatedBy: user.uid,
  };
  try {
    await setDoc(doc(db, 'settings', 'clubConfig'), payload, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, pathForWrite);
  }
}
