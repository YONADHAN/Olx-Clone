import { useContext, useState } from 'react';
import Logo from '../../olx-logo.png';
import './Signup.css';
import { FirebaseContext } from '../Store/FirebaseContext';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom'; 

export default function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const { auth } = useContext(FirebaseContext); 

  const [errors, setErrors] = useState({}); // State to hold validation errors

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({}); // Reset errors

    // Basic validation
    const validationErrors = {};
    if (!username) validationErrors.username = "Username is required.";
    if (!email) validationErrors.email = "Email is required.";
    if (!phone) validationErrors.phone = "Phone number is required.";
    if (!password) validationErrors.password = "Password is required.";
    if (password && password.length < 6) {
      validationErrors.password = "Password must be at least 6 characters.";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors); // Set errors if validation fails
      return;
    }

    const db = getFirestore(); 
    try {
      // Create user with email and password
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update user profile with display name
      await updateProfile(result.user, { displayName: username });
  
      // Add user to Firestore collection
      await addDoc(collection(db, 'users'), {
        id: result.user.uid,
        username: username,
        phone: phone,
      });
      navigate("/login");  
      console.log('User registered and added to Firestore:', result.user);
    } catch (error) {
      console.error('Signup error:', error);
      setErrors({ general: error.message }); // Set general error message
    }
  };

  return (
    <div>
      <div className="signupParentDiv">
        <img width="200px" height="200px" src={Logo} alt="Logo" />
        <form onSubmit={handleSubmit}>
          {errors.general && <p className="error">{errors.general}</p>}
          <label htmlFor="username">Username</label>
          <br />
          <input
            className="input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            id="username"
            name="name"
          />
          {errors.username && <p className="error">{errors.username}</p>}
          <br />
          <label htmlFor="email">Email</label>
          <br />
          <input
            className="input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            name="email"
          />
          {errors.email && <p className="error">{errors.email}</p>}
          <br />
          <label htmlFor="phone">Phone</label>
          <br />
          <input
            className="input"
            type="number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            id="phone"
            name="phone"
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
          <br />
          <label htmlFor="password">Password</label>
          <br />
          <input
            className="input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            name="password"
          />
          {errors.password && <p className="error">{errors.password}</p>}
          <br />
          <button type="submit">Signup</button>
        </form>
        <a href="/login">Login</a>
      </div>
    </div>
  );
}
