import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/config";

const itemsRef = collection(db, "items");

// CREATE
export const addItem = async (name: string, price: number) => {
  console.log("🔥 addItem chamado:", name, price);

  await addDoc(itemsRef, { name, price });

  console.log("✅ salvou no firestore");
};

// DELETE
export const deleteItem = async (id: string) => {
  await deleteDoc(doc(db, "items", id));
};

// UPDATE
export const updateItem = async (id: string, name: string, price: number) => {
  await updateDoc(doc(db, "items", id), { name, price });
};

// READ REALTIME
export const subscribeItems = (callback: (items: any[]) => void) => {
  return onSnapshot(itemsRef, (snapshot) => {
    const items = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(items);
  });
};