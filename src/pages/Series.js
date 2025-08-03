import React, { useState } from "react";
import series from "../data/series";
import "../App.css";
import "./Modal.css";

const Series = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <h2 className="timeline-title">Timeline delle Serie TV</h2>
      <div className="poster-container">
        {series.map((show, index) => (
          <div
            key={index}
            className="poster"
            onClick={() => setSelected(show)}
          >
            <img
              src={show.posterUrl}
              alt={show.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = `${process.env.PUBLIC_URL}/posters/fallback.jpg`;
              }}
            />
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-button"
              onClick={() => setSelected(null)}
            >
              ✖
            </button>
            <div className="modal-body">
              <div className="modal-poster">
                <img
                  src={selected.posterUrl}
                  alt={selected.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `${process.env.PUBLIC_URL}/posters/fallback.jpg`;
                  }}
                />
              </div>
              <div className="modal-info">
                <h2>{selected.title}</h2>
                <p>
                  <strong>Data di uscita:</strong> {selected.releaseDate}
                </p>
                <p>
                  <strong>Episodi:</strong> {selected.episodes}
                </p>
                <p>
                  <strong>Trama:</strong> {selected.plot}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Series;
