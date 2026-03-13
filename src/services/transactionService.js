import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const transactionCollection = collection(db, 'transactions');

export async function createTransaction({ title, amount, type }) {
  await addDoc(transactionCollection, {
    title,
    amount,
    type,
    createdAt: serverTimestamp(),
  });
}

export function subscribeTransactions(callback) {
  const q = query(transactionCollection, orderBy('createdAt', 'desc'));

  return onSnapshot(q, (snapshot) => {
    const items = snapshot.docs.map((entry) => ({
      id: entry.id,
      ...entry.data(),
    }));

    callback(items);
  });
}

export async function removeTransaction(id) {
  await deleteDoc(doc(db, 'transactions', id));
}
