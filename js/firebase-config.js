/* =============================================
   RECEITAS DA ISA — Firebase Configuration
   ============================================= */

const firebaseConfig = {
  apiKey: "AIzaSyDSr3_Nnzdz-_QFsStd8oBCQNhH2qfVf08",
  authDomain: "receitas-da-isa.firebaseapp.com",
  projectId: "receitas-da-isa",
  storageBucket: "receitas-da-isa.firebasestorage.app",
  messagingSenderId: "350952761898",
  appId: "1:350952761898:web:00445d77ac1ab2126f3153",
  measurementId: "G-VLD739BWGM"
};

// Fallbacks seguros caso o CDN externo (gstatic.com) seja bloqueado em iframes de preview
let auth = { currentUser: null };
let db = {};
let storage = {};
let provider = { setCustomParameters: () => {} };
let signInWithPopup = async () => { throw new Error('Login Google indisponível neste ambiente de preview.'); };
let signOut = async () => {};
let onAuthStateChanged = (_auth, cb) => {
  setTimeout(() => cb(null), 0);
  return () => {};
};
let doc = () => ({});
let getDoc = async () => ({ exists: () => false, data: () => ({}) });
let setDoc = async () => {};
let updateDoc = async () => {};
let arrayUnion = (...args) => args;
let arrayRemove = (...args) => args;
let collection = () => ({});
let addDoc = async () => ({ id: 'local_' + Date.now() });
let getDocs = async () => ({ docs: [], empty: true, size: 0, forEach: () => {} });
let deleteDoc = async () => {};
let query = () => ({});
let where = () => ({});
let orderBy = () => ({});
let serverTimestamp = () => new Date().toISOString();
let storageRef = () => ({});
let uploadBytes = async () => {};
let getDownloadURL = async () => '';

try {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Firebase CDN timeout')), 2500)
  );
  const [appMod, authMod, fsMod, stMod] = await Promise.race([
    Promise.all([
      import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js"),
      import("https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js")
    ]),
    timeout
  ]);

  const app = appMod.initializeApp(firebaseConfig);
  auth = authMod.getAuth(app);
  db = fsMod.getFirestore(app);
  storage = stMod.getStorage(app);
  provider = new authMod.GoogleAuthProvider();

  signInWithPopup = authMod.signInWithPopup;
  signOut = authMod.signOut;
  onAuthStateChanged = authMod.onAuthStateChanged;

  doc = fsMod.doc;
  getDoc = fsMod.getDoc;
  setDoc = fsMod.setDoc;
  updateDoc = fsMod.updateDoc;
  arrayUnion = fsMod.arrayUnion;
  arrayRemove = fsMod.arrayRemove;
  collection = fsMod.collection;
  addDoc = fsMod.addDoc;
  getDocs = fsMod.getDocs;
  deleteDoc = fsMod.deleteDoc;
  query = fsMod.query;
  where = fsMod.where;
  orderBy = fsMod.orderBy;
  serverTimestamp = fsMod.serverTimestamp;

  storageRef = stMod.ref;
  uploadBytes = stMod.uploadBytes;
  getDownloadURL = stMod.getDownloadURL;
} catch (err) {
  console.warn('Firebase CDN indisponível neste preview; operando em modo local:', err?.message || err);
}

export {
  auth, db, storage, provider,
  signInWithPopup, signOut, onAuthStateChanged,
  doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove,
  collection, addDoc, getDocs, deleteDoc, query, where, orderBy, serverTimestamp,
  storageRef, uploadBytes, getDownloadURL
};
