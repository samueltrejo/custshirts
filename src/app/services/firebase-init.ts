import { initializeApp } from 'firebase/app';

// TODO: Replace with your Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyDW7h8nFMff_iuMAvDBsLYUdYUN_NkX9R0",
  authDomain: "custshirt-6184a.firebaseapp.com",
  projectId: "custshirt-6184a",
  storageBucket: "custshirt-6184a.firebasestorage.app",
  messagingSenderId: "939018842610",
  appId: "1:939018842610:web:b0cb0e38f5c617c1523b6b",
  measurementId: "G-VBJRE7HQG9"
};

export const firebaseApp = initializeApp(firebaseConfig);