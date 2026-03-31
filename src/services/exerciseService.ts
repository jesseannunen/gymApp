import { db } from "../api/firebase";
import { collection, getDocs } from "firebase/firestore";

export const getExercises = async () => {
  const snapshot = await getDocs(collection(db, "exercises"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as any),
  }));
};