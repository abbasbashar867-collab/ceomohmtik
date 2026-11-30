import { doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { PlatformState } from './store';

const STATE_DOC_COLLECTION = 'platform_state';
const STATE_DOC_ID = 'global_v1';

/**
 * Saves the platform state snapshot to Cloud Firestore so all devices
 * (mobile, tablet, desktop) share the exact same live database.
 */
export async function syncStateToFirestore(state: PlatformState): Promise<void> {
  if (!isFirebaseConfigured()) return;
  try {
    // Strip currentUser (session-local) and any undefined fields (Firestore rejects undefined)
    const { currentUser, ...sharedState } = state;
    const sanitized = JSON.parse(JSON.stringify(sharedState));
    await setDoc(doc(db, STATE_DOC_COLLECTION, STATE_DOC_ID), sanitized, { merge: true });
  } catch (err) {
    console.error('Firestore sync write error:', err);
  }
}

export async function loadStateFromFirestore(): Promise<Partial<PlatformState> | null> {
  if (!isFirebaseConfigured()) return null;
  try {
    const snap = await getDoc(doc(db, STATE_DOC_COLLECTION, STATE_DOC_ID));
    if (snap.exists()) {
      return snap.data() as Partial<PlatformState>;
    }
    return null;
  } catch (err) {
    console.error('Firestore load error:', err);
    return null;
  }
}

export function subscribeToFirestoreState(
  onUpdate: (remoteState: Partial<PlatformState>) => void
): () => void {
  if (!isFirebaseConfigured()) return () => {};
  try {
    return onSnapshot(doc(db, STATE_DOC_COLLECTION, STATE_DOC_ID), (snap) => {
      if (snap.exists()) {
        onUpdate(snap.data() as Partial<PlatformState>);
      }
    });
  } catch (err) {
    console.error('Firestore subscribe error:', err);
    return () => {};
  }
}
