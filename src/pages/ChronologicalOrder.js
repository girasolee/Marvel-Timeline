import React, { useState } from "react";
import movies from "../data/movies";
import "../App.css";
import "./Modal.css";

const ChronologicalOrder = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const sorted = [...movies].sort(
    (a, b) => a.inUniverseYear - b.inUniverseYear
  );

  return (
    <>
      <h2 className="timeline-title">Timeline cronologica (in-universe)</h2>
      <div className="poster-container">
        {sorted.map((movie, i) => (
          <div
            key={i}
            className="poster"
            onClick={() => setSelectedMovie(movie)}
          >
            <img
              src={movie.posterUrl}
              alt={movie.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `${process.env.PUBLIC_URL}/posters/fallback.jpg`;
              }}
            />
          </div>
        ))}
      </div>

      {selectedMovie && (
        <div className="modal-overlay" onClick={() => setSelectedMovie(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setSelectedMovie(null)}
            >
              ✖
            </button>
            <div className="modal-body">
              <div className="modal-poster">
                <img
                  src={selectedMovie.posterUrl}
                  alt={selectedMovie.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `${process.env.PUBLIC_URL}/posters/fallback.jpg`;
                  }}
                />
              </div>
              <div className="modal-info">
                <h2>{selectedMovie.title}</h2>
                <p>
                  <strong>Data di uscita:</strong> {selectedMovie.releaseDate}
                </p>
                <p>
                  <strong>Anno (universo):</strong>{" "}
                  {selectedMovie.inUniverseYear}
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
        </div>
      )}
    </>
  );
};

export default ChronologicalOrder;
