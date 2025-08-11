import PropTypes from 'prop-types';

function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="user-header">
        <img 
          src={user.avatar_url} 
          alt={user.login} 
          className="user-avatar"
        />
        <h2>{user.name || user.login}</h2>
        {user.bio && <p className="user-bio">{user.bio}</p>}
      </div>
      
      <div className="user-stats">
        <div className="stat">
          <span className="stat-number">{user.public_repos}</span>
          <span className="stat-label">Repos</span>
        </div>
        <div className="stat">
          <span className="stat-number">{user.followers}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat">
          <span className="stat-number">{user.following}</span>
          <span className="stat-label">Following</span>
        </div>
      </div>
      
      <div className="user-links">
        {user.blog && (
          <a href={user.blog} target="_blank" rel="noopener noreferrer">
            Website
          </a>
        )}
        <a 
          href={user.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="github-link"
        >
          View on GitHub
        </a>
      </div>
    </div>
  );
}

UserCard.propTypes = {
  user: PropTypes.shape({
    avatar_url: PropTypes.string.isRequired,
    login: PropTypes.string.isRequired,
    name: PropTypes.string,
    bio: PropTypes.string,
    public_repos: PropTypes.number.isRequired,
    followers: PropTypes.number.isRequired,
    following: PropTypes.number.isRequired,
    blog: PropTypes.string,
    html_url: PropTypes.string.isRequired,
  }).isRequired,
};

export default UserCard;