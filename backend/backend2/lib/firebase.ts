// Import Firebase functions
import { initializeApp } from 'firebase/app';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDWJtkbAPcV4ZbfYn0McJVSodGEdwKQqfE",
  authDomain: "auth-next-js-5b008.firebaseapp.com",
  projectId: "auth-next-js-5b008",
  storageBucket: "auth-next-js-5b008.appspot.com",  // Corrected key
  messagingSenderId: "435876275276",
  appId: "1:435876275276:web:06db581e06a2723b64c0e9",
  measurementId: "G-KYKVBS4Z6D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
