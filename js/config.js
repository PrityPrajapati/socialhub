// Firebase Configuration
// Replace with your actual Firebase config
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDUY4Y3SD4aFEk4vA5MhjkRaB6tltyvgj8",
  authDomain: "socialhub-26ddd.firebaseapp.com",
  projectId: "socialhub-26ddd",
  storageBucket: "socialhub-26ddd.firebasestorage.app",
  messagingSenderId: "681041978013",
  appId: "1:681041978013:web:2f408d597a81bd380caa74",
  measurementId: "G-223Y1G6MZQ"
};

// Initialize Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// App Configuration
export const APP_CONFIG = {
  name: 'SocialHub',
  version: '1.0.0',
  maxFileSize: 5 * 1024 * 1024, // 5MB
  supportedFileTypes: ['txt', 'json', 'csv'],
  privacyScoreWeights: {
    email: 15,
    phone: 20,
    address: 25,
    ssn: 30,
    creditCard: 30,
    dateOfBirth: 20,
    personalInfo: 10,
    location: 15
  }
};
