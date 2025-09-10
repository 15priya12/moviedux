import React from "react";
import "../styles.css";
import MovieCard from "./MovieCard";
export default function Watchlist({ movies, watchlist, toggleWatchList }) {
  return (
    <div>
      <div className="watchlist">
        {watchlist.map((id) => {
          const movie = movies.find((movie) => movie.id === id);
          return (
            <MovieCard
              movie={movie}
              key={id}
              toggleWatchList={toggleWatchList}
              iswatchlisted={true}
            ></MovieCard>
          );
        })}
      </div>
    </div>
  );
}
