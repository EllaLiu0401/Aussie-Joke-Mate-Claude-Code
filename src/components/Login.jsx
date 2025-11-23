import { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      localStorage.setItem('aussieJokesUser', username.trim());
      onLogin(username.trim());
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🦘 Aussie Jokes</h1>
          <p>Learn Australian English through humor!</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="username">What's your name?</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name"
              autoFocus
              required
            />
          </div>

          <button type="submit" className="login-button">
            Get Started
          </button>
        </form>

        <p className="login-footer">
          No password needed - just here to learn and have fun!
        </p>
      </div>
    </div>
  );
}

export default Login;
