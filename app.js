import { useState } from 'react';
import Login from './login';
import Main from './main';
import SignUp from './signup';
 
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [screen, setScreen] = useState('login');
  const [user, setUser] = useState(null);
 
  if (isLoggedIn) {
    return <Main setIsLoggedIn={setIsLoggedIn} />;
  }
 
  if (screen === 'signup') {
    return <SignUp setScreen={setScreen} setUser={setUser} />;
  }
 
  return (
<Login
      setIsLoggedIn={setIsLoggedIn}
      setScreen={setScreen}
      user={user}
    />
  );
}