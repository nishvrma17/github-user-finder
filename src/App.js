import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    fetchUser(username);
  }, []);

  const fetchUser = async (username) => {
    if (!username) return;
    
    setLoading(true);
    setError(false);
    
    try {
      const response = await axios.get(`https://api.github.com/users/${username}`);
      setUserData(response.data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchUser(username);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">
          <svg className="github-logo" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
          GitHub User Finder
        </h1>
        <p className="app-subtitle">Discover GitHub profiles and explore developer portfolios</p>
      </div>

      <div className="search-container">
  <div className="search-card">
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        ref={inputRef}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter GitHub username"
        className="search-input"
      />
      <button
        type="submit"
        disabled={loading}
        className="search-button"
      >
        {loading ? (
          <svg className="loading-spinner" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
        ) : (
          'Search'
        )}
      </button>
    </form>
  </div>
</div>

      {userData && !error && (
        <div className="results-container fade-in">
          <div className="results-card">
            <div className="profile-container">
              <div className="profile-image-container">
                <img 
                  src={userData.avatar_url} 
                  alt="User Avatar" 
                  className="profile-image"
                />
                <div className="profile-type">
                  <span>{userData.type}</span>
                </div>
              </div>

              <div className="profile-info">
                <div className="profile-header">
                  <h2 className="profile-name">
                    {userData.name || userData.login}
                  </h2>
                  <p className="profile-username">
                    @{userData.login}
                  </p>
                  <p className="profile-bio">
                    {userData.bio || 'No bio available'}
                  </p>
                </div>

                <div className="stats-container">
                  <div className="stat-item">
                    <div className="stat-number">{userData.public_repos}</div>
                    <div className="stat-label">Repositories</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">{userData.followers}</div>
                    <div className="stat-label">Followers</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">{userData.following}</div>
                    <div className="stat-label">Following</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">{userData.public_gists}</div>
                    <div className="stat-label">Gists</div>
                  </div>
                </div>

                <div className="additional-info">
                  {userData.location && (
                    <div className="info-item">
                      <svg className="info-icon" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      <span>{userData.location}</span>
                    </div>
                  )}
                  {userData.company && (
                    <div className="info-item">
                      <svg className="info-icon" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                      </svg>
                      <span>{userData.company}</span>
                    </div>
                  )}
                  {userData.blog && (
                    <div className="info-item">
                      <svg className="info-icon" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
                      </svg>
                      <a 
                        href={userData.blog.startsWith('http') ? userData.blog : `https://${userData.blog}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        {userData.blog}
                      </a>
                    </div>
                  )}
                  <div className="info-item">
                    <svg className="info-icon" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                    <span>Joined {formatDate(userData.created_at)}</span>
                  </div>
                </div>

                <a 
                  href={userData.html_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="profile-button"
                >
                  View GitHub Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="error-container fade-in">
          <div className="error-card">
            <svg className="error-icon" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
            </svg>
            <h3 className="error-title">User Not Found</h3>
            <p className="error-message">The GitHub username you entered doesn't exist. Please check the spelling and try again.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;