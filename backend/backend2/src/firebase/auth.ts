// import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
// import app from "./config";

// const auth = getAuth(app);
// const provider = new GoogleAuthProvider();

// export const googleSignIn = async () => {
//   try {
//     const result = await signInWithPopup(auth, provider);
//     const user = result.user;
//     return user;
//   } catch (error: any) {
//     console.error("Google Sign-In Error:", error.message);
//     throw error;
//   }
// };
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import app from "./config";

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

// Register a user with email and password
export const registerUser = async (email: string, password: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Sign in user with email and password
export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Google Sign-In
export const googleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
