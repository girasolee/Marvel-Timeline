import React from "react";
import "./MoviePoster.css";

function MoviePoster({ movie, onClick }) {
  return (
    <div className="poster" onClick={() => onClick(movie)}>
      <img src={movie.posterUrl} alt={movie.title} />
    </div>
  );
}

export default MoviePoster;
