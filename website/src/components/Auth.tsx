import React, { useState } from 'react';

export default function Auth() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const endpoint = isLogin ? '/api/token' : '/api/users/';
    const method = 'POST';
    const body = new URLSearchParams();
    body.append('username', username);
    body.append('password', password);

    try {
      const res = await fetch(endpoint, {
        method,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body,
      });
      const data = await res.json();

      if (res.ok) {
        setMessage(isLogin ? 'Login successful!' : 'Registration successful!');
        // Handle token storage for login if needed
        if (isLogin && data.access_token) {
            localStorage.setItem('access_token', data.access_token);
        }
      } else {
        setMessage(data.detail || 'An error occurred.');
      }
    } catch (error) {
      console.error('Auth error:', error);
      setMessage('Network error or server unreachable.');
    }
  };

  return (
    <div>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
      </form>
      <p>{message}</p>
      <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? 'Need to Register?' : 'Already have an account?'}
      </button>
    </div>
  );
}
