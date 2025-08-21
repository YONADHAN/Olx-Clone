import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyAAzAMevd-NUqXb3wCbTT6ezZukxDfs7OI",
  authDomain: "olx-clone-54a44.firebaseapp.com",
  projectId: "olx-clone-54a44",
  storageBucket: "olx-clone-54a44.appspot.com",
  messagingSenderId: "579379163782",
  appId: "1:579379163782:web:f17d9986839f2a459cd707",
  measurementId: "G-YZ0R6L6SKT"
};

const Firebase = initializeApp(firebaseConfig);
const auth = getAuth(Firebase);
const storage = getStorage(Firebase); 
const firestore = getFirestore(Firebase); 


export { Firebase, auth, storage, firestore };
