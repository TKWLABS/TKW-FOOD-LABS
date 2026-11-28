import {
  collection,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  setDoc,
  query,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

export type CustomerVoteChoice = 'would_buy' | 'pass' | null;

export interface DishTally {
  dishId: string;
  dishTitle: string;
  yesCount: number;
  noCount: number;
}

export interface LaunchAlertRecord {
  alertId: string;
  dishId: string;
  dishTitle: string;
  customerName: string;
  contactInfo: string;
  createdAtLabel: string;
}

const LOCAL_VOTES_KEY = 'tkw_customer_votes_v1';
const LOCAL_ALERTS_KEY = 'tkw_customer_alerts_v1';

const sanitizeId = (raw: string): string => {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
  return cleaned || 'dish-item';
};

const generateUniqueId = (prefix: string): string => {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120);
};

export const loadLocalUserVotes = (): Record<string, CustomerVoteChoice> => {
  try {
    const raw = localStorage.getItem(LOCAL_VOTES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, CustomerVoteChoice>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

export const saveLocalUserVote = (dishId: string, vote: CustomerVoteChoice): Record<string, CustomerVoteChoice> => {
  const current = loadLocalUserVotes();
  const next = { ...current, [dishId]: vote };
  try {
    localStorage.setItem(LOCAL_VOTES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restrictions
  }
  return next;
};

export const loadLocalSavedAlerts = (): Record<string, boolean> => {
  try {
    const raw = localStorage.getItem(LOCAL_ALERTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

export const markLocalAlertSaved = (dishId: string): Record<string, boolean> => {
  const current = loadLocalSavedAlerts();
  const next = { ...current, [dishId]: true };
  try {
    localStorage.setItem(LOCAL_ALERTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restrictions
  }
  return next;
};

export const subscribeDemandTallies = (
  onUpdate: (tallies: Record<string, DishTally>) => void
): (() => void) => {
  const path = 'demand_tallies';
  return onSnapshot(
    collection(db, path),
    (snapshot) => {
      const next: Record<string, DishTally> = {};
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        next[docSnap.id] = {
          dishId: docSnap.id,
          dishTitle: typeof data.dishTitle === 'string' ? data.dishTitle : docSnap.id,
          yesCount: typeof data.yesCount === 'number' && data.yesCount >= 0 ? Math.floor(data.yesCount) : 0,
          noCount: typeof data.noCount === 'number' && data.noCount >= 0 ? Math.floor(data.noCount) : 0,
        };
      });
      onUpdate(next);
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
};

export const registerCustomerVote = async (params: {
  dishId: string;
  dishTitle: string;
  voteType: 'would_buy' | 'pass';
  previousVote: CustomerVoteChoice;
}): Promise<void> => {
  const dishId = sanitizeId(params.dishId);
  const dishTitle = (params.dishTitle || dishId).trim().slice(0, 160);
  const tallyPath = `demand_tallies/${dishId}`;
  const registrationId = generateUniqueId('reg');
  const regPath = `buyer_registrations/${registrationId}`;

  if (params.previousVote === params.voteType) {
    return;
  }

  try {
    await runTransaction(db, async (transaction) => {
      const tallyRef = doc(db, 'demand_tallies', dishId);
      const regRef = doc(db, 'buyer_registrations', registrationId);
      const tallySnap = await transaction.get(tallyRef);

      if (!tallySnap.exists()) {
        transaction.set(tallyRef, {
          dishId,
          dishTitle,
          yesCount: params.voteType === 'would_buy' ? 1 : 0,
          noCount: params.voteType === 'pass' ? 1 : 0,
          updatedAt: serverTimestamp(),
        });
      } else {
        const data = tallySnap.data();
        const existingYes = typeof data.yesCount === 'number' ? Math.max(0, Math.floor(data.yesCount)) : 0;
        const existingNo = typeof data.noCount === 'number' ? Math.max(0, Math.floor(data.noCount)) : 0;

        let nextYes = existingYes;
        let nextNo = existingNo;

        if (params.voteType === 'would_buy') {
          nextYes = existingYes + 1;
          if (params.previousVote === 'pass' && existingNo >= 1) {
            nextNo = existingNo - 1;
          }
        } else {
          nextNo = existingNo + 1;
          if (params.previousVote === 'would_buy' && existingYes >= 1) {
            nextYes = existingYes - 1;
          }
        }

        transaction.update(tallyRef, {
          dishTitle,
          yesCount: nextYes,
          noCount: nextNo,
          updatedAt: serverTimestamp(),
        });
      }

      transaction.set(regRef, {
        registrationId,
        dishId,
        dishTitle,
        voteType: params.voteType,
        quantity: 1,
        createdAt: serverTimestamp(),
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${tallyPath} + ${regPath}`);
  }
};

export const registerLaunchAlert = async (params: {
  dishId: string;
  dishTitle: string;
  customerName: string;
  contactInfo: string;
}): Promise<void> => {
  const dishId = sanitizeId(params.dishId);
  const dishTitle = (params.dishTitle || dishId).trim().slice(0, 160);
  const customerName = params.customerName.trim().slice(0, 80);
  const contactInfo = params.contactInfo.trim().slice(0, 120);
  if (contactInfo.length < 3) {
    throw new Error('Please enter a valid email address or mobile number.');
  }

  const alertId = generateUniqueId('alert');
  const alertPath = `launch_alerts/${alertId}`;

  try {
    await setDoc(doc(db, 'launch_alerts', alertId), {
      alertId,
      dishId,
      dishTitle,
      customerName,
      contactInfo,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, alertPath);
  }
};

export const subscribeAdminLaunchAlerts = (
  onUpdate: (alerts: LaunchAlertRecord[]) => void,
  onAuthError?: (err: Error) => void
): (() => void) => {
  const path = 'launch_alerts';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const records: LaunchAlertRecord[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null;
        records.push({
          alertId: docSnap.id,
          dishId: typeof data.dishId === 'string' ? data.dishId : '',
          dishTitle: typeof data.dishTitle === 'string' ? data.dishTitle : '',
          customerName: typeof data.customerName === 'string' ? data.customerName : '',
          contactInfo: typeof data.contactInfo === 'string' ? data.contactInfo : '',
          createdAtLabel: ts ? ts.toLocaleString('en-GB') : 'Just now',
        });
      });
      onUpdate(records);
    },
    (error) => {
      if (onAuthError && error instanceof Error) {
        onAuthError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
};
