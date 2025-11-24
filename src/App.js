// src/App.js
import React, { useState } from 'react';
import LoginPage from './LoginPage';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome, {user.username}!</h1>
      <p>You’re logged in. Dashboard content goes here.</p>
    </div>
  );
}

export default App;
