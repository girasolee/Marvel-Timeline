import React, { useState } from "react";
import movies from "../data/movies";
import "../App.css";
import "../components/MoviePoster.css";

const Gallery = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const closeModal = () => setSelectedMovie(null);

  return (
    <div style={{ padding: "1rem" }}>
      <h2 className="page-title with-underline">Marvel Movie Gallery</h2>

      <div className="gallery-grid">
        {movies.map((movie, index) => (
          <div
            key={index}
            className="poster"
            onClick={() => setSelectedMovie(movie)}
          >
            <img
              src={movie.posterUrl}
              alt={movie.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `${process.env.PUBLIC_URL}/posters/fallback.jpg`; // fallback generico
              }}
            />
          </div>
        ))}
      </div>

      {selectedMovie && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={closeModal}>
              ✖
            </button>
            <img
              src={selectedMovie.posterUrl}
              alt={selectedMovie.title}
              className="modal-poster"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `${process.env.PUBLIC_URL}/posters/fallback.jpg`;
              }}
            />
            <div className="modal-details">
              <h2>{selectedMovie.title}</h2>
              <p>
                <strong>Data di uscita:</strong> {selectedMovie.releaseDate}
              </p>
              <p>
                <strong>Anno (universo):</strong> {selectedMovie.inUniverseYear}
              </p>
              <p>
                <strong>Fase:</strong> {selectedMovie.phase}
              </p>
              <p>
                <strong>Saga:</strong> {selectedMovie.saga}
              </p>
              <p>
                <strong>Trama:</strong> {selectedMovie.plot}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
