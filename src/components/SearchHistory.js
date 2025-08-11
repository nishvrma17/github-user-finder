import PropTypes from 'prop-types';

function SearchHistory({ history, onHistoryClick }) {
  return (
    <div className="search-history">
      <h3>Recent Searches:</h3>
      <ul>
        {history.map((item, index) => (
          <li key={index}>
            <button 
              onClick={() => onHistoryClick(item)}
              className="history-button"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

SearchHistory.propTypes = {
  history: PropTypes.arrayOf(PropTypes.string).isRequired,
  onHistoryClick: PropTypes.func.isRequired,
};

export default SearchHistory;