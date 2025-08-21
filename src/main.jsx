import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { FirebaseProvider, Context } from './Components/Store/FirebaseContext.jsx';
createRoot(document.getElementById('root')).render(
  <FirebaseProvider>
    <Context>
    <App />
    </Context>
  </FirebaseProvider>
);
