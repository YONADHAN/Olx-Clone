import React, { useContext, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './Pages/Home';
import Signup from './Components/Signup/Signup';
import Login from './Pages/Login';
import Create from './Pages/Create'
import View from './Pages/ViewPost'
import { AuthContext } from './Components/Store/FirebaseContext';
import { getAuth, onAuthStateChanged } from 'firebase/auth'; 
import Post from './Components/Store/PostContext';
const App = () => {
  const { setUser } = useContext(AuthContext);
  const auth = getAuth(); 
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user); 
    });
    return () => unsubscribe(); 
  }, [auth, setUser]);

  return (
    <div>
      <Post>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='/create' element={<Create/>}/>
          <Route path='/view' element={<View/>}/>
        </Routes>
      </Router>
      </Post>
    </div>
  );
};

export default App;
