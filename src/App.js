import React, { useState } from "react";
import "./App.css";

const MusicArtistReview = () => {
  const initialArtists = [
    { id: 1, name: "The Weeknd", album: "After Hours", imgSrc: "https://m.media-amazon.com/images/M/MV5BMjEyMTNmNmQtNjFhOS00YmJhLWE4M2EtM2NhZTE2Zjk0ZDhjXkEyXkFqcGc@._V1_QL75_UX190_CR0,48,190,190_.jpg/300", ratings: [], reviews: [] },
    { id: 2, name: "Ariana Grande", album: "Positions", imgSrc: "https://www.billboard.com/wp-content/uploads/2022/08/Ariana-Grande-the-voice-2021-billboard-1548.jpg?w=875&h=583&crop=1", ratings: [], reviews: [] },
    { id: 3, name: "Ed Sheeran", album: "÷ (Divide)", imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQosXorhydu5a1xKXfZyVZr34TQM3wADo7QaQ&s", ratings: [], reviews: [] },
    { id: 4, name: "Jennie", album: "Solo", imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRonLerAEXYT4DTD7QV4Y1mrnN3gwr0NeGLa0_wltRjc7iPTwz9qSA1XJGEtBrUyKleOV0&usqp=CAU/300", ratings: [], reviews: [] },
    { id: 5, name: "Shawn Mendes", album: "Wonder", imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNKbYFg-i_bDA4mJAXhSQ66ieb6fxRKR8cGA&s", ratings: [], reviews: [] }
  ];

  const [artists, setArtists] = useState(initialArtists);
  const [reviewInputs, setReviewInputs] = useState({});

  const handleRatingChange = (id, rating) => {
    setArtists((prevArtists) =>
      prevArtists.map((artist) =>
        artist.id === id ? { ...artist, ratings: [...artist.ratings, rating] } : artist
      )
    );
  };

  const calculateAverageRating = (ratings) => {
    if (ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, val) => acc + val, 0);
    return (sum / ratings.length).toFixed(1);
  };

  const handleReviewChange = (id, value) => {
    setReviewInputs({ ...reviewInputs, [id]: value });
  };

  const handleAddReview = (id) => {
    if (!reviewInputs[id]) return;
    setArtists((prevArtists) =>
      prevArtists.map((artist) =>
        artist.id === id
          ? { ...artist, reviews: [...artist.reviews, reviewInputs[id]] }
          : artist
      )
    );
    setReviewInputs({ ...reviewInputs, [id]: "" });
  };

  const resetData = () => {
    setArtists(initialArtists);
    setReviewInputs({});
  };

  // Sort artists by highest rating
  const sortedArtists = [...artists].sort((a, b) => calculateAverageRating(b.ratings) - calculateAverageRating(a.ratings));
  const topArtist = sortedArtists[0];

  return (
    <div className="app-container">
      <h1 className="heading">🎵 Music Awards 🎶</h1>

      {/* Top Artist with Crown */}
      {topArtist && (
        <div key={topArtist.id} className="container top-artist" style={{ position: "relative" }}>
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/029/881/645/small/3d-golden-crown-ai-generative-free-png.png"
            alt="Crown"
            className="crown"
          />
          <img src={topArtist.imgSrc} alt={topArtist.name} className="artist-image" />
          <p className="artist-name">{topArtist.name}</p>
          <p className="artist-album"><strong>Album:</strong> {topArtist.album}</p>
          <p><strong>Average Rating:</strong> ⭐ {calculateAverageRating(topArtist.ratings)} / 5</p>

          {/* Star Rating */}
          <div className="rating-section">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className="star" onClick={() => handleRatingChange(topArtist.id, star)}>⭐</span>
            ))}
          </div>

          {/* Review Section */}
          <div className="review-section">
            <input
              type="text"
              placeholder="Write a review..."
              value={reviewInputs[topArtist.id] || ""}
              onChange={(e) => handleReviewChange(topArtist.id, e.target.value)}
            />
            <button onClick={() => handleAddReview(topArtist.id)}>Submit</button>
            <ul>{topArtist.reviews.map((review, index) => <li key={index}>{review}</li>)}</ul>
          </div>
        </div>
      )}

      {/* Other Artists */}
      <div className="container-wrapper">
        {sortedArtists.slice(1).map((artist) => (
          <div key={artist.id} className="container">
            <img src={artist.imgSrc} alt={artist.name} className="artist-image" />
            <p className="artist-name">{artist.name}</p>
            <p className="artist-album"><strong>Album:</strong> {artist.album}</p>
            <p><strong>Average Rating:</strong> ⭐ {calculateAverageRating(artist.ratings)} / 5</p>

            {/* Star Rating */}
            <div className="rating-section">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="star" onClick={() => handleRatingChange(artist.id, star)}>⭐</span>
              ))}
            </div>

            {/* Review Section */}
            <div className="review-section">
              <input
                type="text"
                placeholder="Write a review..."
                value={reviewInputs[artist.id] || ""}
                onChange={(e) => handleReviewChange(artist.id, e.target.value)}
              />
              <button onClick={() => handleAddReview(artist.id)}>Submit</button>
              <ul>{artist.reviews.map((review, index) => <li key={index}>{review}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>

      {/* Reset Button */}
      <button className="reset-button" onClick={resetData}>
        Reset Ratings & Reviews
      </button>
    </div>
  );
};

export default MusicArtistReview;