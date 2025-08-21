//firebaseContext to provide firebase functions 
import { createContext,useState } from "react";
import { Firebase, auth, storage, firestore } from "../Firebase/config"; 

export const FirebaseContext = createContext(null);

export const FirebaseProvider = ({ children }) => {
  return (
    <FirebaseContext.Provider value={{ Firebase, auth, storage, firestore }}>
      {children}
    </FirebaseContext.Provider>
  );
};
// Auth Context for storing authenticated user
export const AuthContext = createContext(null);

export function Context({ children }) {
  const [user, setUser] = useState(null); 

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}



