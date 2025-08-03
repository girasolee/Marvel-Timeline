import React, { useState } from "react";
import movies from "../data/movies";
import MoviePoster from "../components/MoviePoster";
import "../App.css";
import "./Modal.css";

const ReleaseOrder = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const sorted = [...movies].sort(
    (a, b) => new Date(a.releaseDate) - new Date(b.releaseDate)
  );

  return (
    <>
      <h2 className="timeline-title">Timeline in ordine di uscita</h2>

      <div className="poster-container">
        {sorted.map((movie, i) => (
          <MoviePoster
            key={i}
            movie={movie}
            onClick={() => setSelectedMovie(movie)}
          />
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
                    e.target.src =
                      `${process.env.PUBLIC_URL}/posters/fallback.jpg`;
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

export default ReleaseOrder;
