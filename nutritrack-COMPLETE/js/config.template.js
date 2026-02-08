// ============================================
// Firebase Configuration Template
// ============================================
// 
// INSTRUCTIONS:
// 1. Copy this file to config.js
// 2. Replace the placeholder values with your actual credentials
// 3. NEVER commit config.js to GitHub (it's in .gitignore)
//
// Get Firebase credentials:
// https://console.firebase.google.com → Project Settings → General
//
// Get USDA API Key (free):
// https://fdc.nal.usda.gov/api-key-signup.html
// ============================================

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// USDA FoodData Central API Key
const USDA_API_KEY = "YOUR_USDA_API_KEY_HERE";

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

console.log('✅ Firebase initialized');
