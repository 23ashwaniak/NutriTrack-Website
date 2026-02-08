// Authentication Functions
function showMessage(message, type = 'info') {
  const div = document.createElement('div');
  div.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 25px;
    background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#10b981'};
    color: white;
    border-radius: 10px;
    z-index: 9999;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    font-weight: 500;
  `;
  div.textContent = message;
  document.body.appendChild(div);
  
  setTimeout(() => div.remove(), 3000);
}

function checkAuth() {
  return new Promise((resolve) => {
    auth.onAuthStateChanged((user) => resolve(user));
  });
}

async function signup(email, password, userData) {
  const result = await auth.createUserWithEmailAndPassword(email, password);
  const user = result.user;
  
  await user.updateProfile({ displayName: userData.name });
  
  await db.collection('users').doc(user.uid).set({
    name: userData.name,
    email: email,
    height: userData.height || null,
    weight: userData.weight || null,
    calories: userData.calories || 2000,
    protein: userData.protein || 150,
    carbs: userData.carbs || 200,
    fats: userData.fats || 67,
    createdAt: new Date()
  });
  
  return user;
}

async function login(email, password) {
  const result = await auth.signInWithEmailAndPassword(email, password);
  return result.user;
}

async function logout() {
  await auth.signOut();
  window.location.href = 'index.html';
}

async function requireAuth() {
  const user = await checkAuth();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}

async function redirectIfLoggedIn() {
  const user = await checkAuth();
  if (user) window.location.href = 'dashboard.html';
}

async function getUserProfile(userId) {
  const doc = await db.collection('users').doc(userId).get();
  return doc.exists ? doc.data() : null;
}

function getAuthErrorMessage(errorCode) {
  const errors = {
    'auth/email-already-in-use': 'This email is already registered.',
    'auth/invalid-email': 'Invalid email address.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/user-not-found': 'No account found with this email.',
    'auth/wrong-password': 'Incorrect password.',
  };
  return errors[errorCode] || 'An error occurred. Please try again.';
}
