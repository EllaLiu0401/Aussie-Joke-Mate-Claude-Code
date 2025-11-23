import { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jokes } from '../data/jokes';
import './JokeCard.css';

function JokeCard({ username, onLogout }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [favorites, setFavorites] = useState([]);
  const jokeCardRef = useRef(null);

  const currentJoke = jokes[currentIndex];

  // Load favorites from local storage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('aussieJokesFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const isFavorite = favorites.includes(currentJoke.id);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % jokes.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + jokes.length) % jokes.length);
  };

  const toggleFavorite = () => {
    let newFavorites;
    if (isFavorite) {
      newFavorites = favorites.filter(id => id !== currentJoke.id);
    } else {
      newFavorites = [...favorites, currentJoke.id];
    }
    setFavorites(newFavorites);
    localStorage.setItem('aussieJokesFavorites', JSON.stringify(newFavorites));
  };

  const downloadImage = async () => {
    if (jokeCardRef.current) {
      try {
        const canvas = await html2canvas(jokeCardRef.current, {
          backgroundColor: '#ffffff',
          scale: 2,
          logging: false,
        });

        const link = document.createElement('a');
        link.download = `aussie-joke-${currentJoke.id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch (error) {
        console.error('Error generating image:', error);
        alert('Failed to download image. Please try again.');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('aussieJokesUser');
    onLogout();
  };

  return (
    <div className="joke-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">🦘 Aussie Jokes</h1>
        </div>
        <div className="header-right">
          <span className="username-display">G'day, {username}!</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="joke-content">
        {/* Joke card (the part to be downloaded) */}
        <div ref={jokeCardRef} className="joke-card">
          <div className="joke-header-section">
            <div className="joke-number">Joke {currentIndex + 1} of {jokes.length}</div>
          </div>

          <div className="joke-text">
            {currentJoke.joke}
          </div>

          <div className="explanation-section">
            <h3 className="section-title">Why is it funny?</h3>
            <p className="explanation-text">{currentJoke.explanation.why}</p>

            {currentJoke.explanation.wordplay && (
              <div className="detail-badge wordplay-badge">
                <span className="badge-icon">🎭</span>
                <span className="badge-label">Contains Wordplay</span>
              </div>
            )}

            {currentJoke.explanation.pun && (
              <div className="pun-section">
                <strong>Pun:</strong> {currentJoke.explanation.pun}
              </div>
            )}
          </div>

          {currentJoke.explanation.slang.length > 0 && (
            <div className="slang-section">
              <h3 className="section-title">Australian Slang Used</h3>
              <div className="slang-list">
                {currentJoke.explanation.slang.map((item, index) => (
                  <div key={index} className="slang-item">
                    <span className="slang-term">{item.term}</span>
                    <span className="slang-meaning">{item.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentJoke.vocabulary.length > 0 && (
            <div className="vocabulary-section">
              <h3 className="section-title">Advanced Vocabulary (IELTS 7+)</h3>
              <div className="vocabulary-list">
                {currentJoke.vocabulary.map((item, index) => (
                  <div key={index} className="vocabulary-item">
                    <div className="vocabulary-word">{item.word}</div>
                    <div className="vocabulary-explanation">{item.explanation}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="action-buttons">
          <button
            onClick={toggleFavorite}
            className={`action-button favorite-button ${isFavorite ? 'favorited' : ''}`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'} {isFavorite ? 'Favorited' : 'Favorite'}
          </button>

          <button
            onClick={downloadImage}
            className="action-button download-button"
            title="Download as image"
          >
            📥 Download
          </button>
        </div>

        {/* Navigation */}
        <div className="navigation-buttons">
          <button onClick={handlePrevious} className="nav-button">
            ← Previous
          </button>
          <button onClick={handleNext} className="nav-button nav-button-primary">
            Next →
          </button>
        </div>

        {/* Favorites counter */}
        <div className="favorites-info">
          You have {favorites.length} favorite joke{favorites.length !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  );
}

export default JokeCard;
