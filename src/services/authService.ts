import { auth, db } from "../api/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { signOut } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export const login = async (email: string, password: string) => {
  return await signInWithEmailAndPassword(auth, email, password);
};

export const logout = async () => {
  return await signOut(auth);
};

export const register = async (email: string, password: string, username: string) => {
   const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  const user = userCredential.user;

  // tallennetaan käyttäjän lisätiedot Firestoreen
  await setDoc(doc(db, "users", user.uid), {
    email,
    username,
    createdAt: new Date(),
  });

  return user;
};