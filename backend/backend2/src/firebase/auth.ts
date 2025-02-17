// src/firebase/auth.ts
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { app } from './config'; // Import the initialized app

// Get Firebase Auth instance
const auth = getAuth(app);

// Google Sign-In function
const googleSignIn = async () => {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user; // Return the signed-in user
  } catch (error) {
    console.error("Error during Google Sign-In:", error);
    throw error; // Re-throw the error for handling in the component
  }
};

// Export auth and googleSignIn for use in other files
export { auth, googleSignIn };