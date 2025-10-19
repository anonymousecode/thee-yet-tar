"use client";
import React, { useState, useEffect, useRef } from "react";
import MovieCard from "./components/moviecard";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const fetched = useRef(false); // ✅ used to prevent duplicate fetching in dev

  useEffect(() => {
    // ✅ prevent running twice (React Strict Mode behavior)
    if (fetched.current) return;
    fetched.current = true;

    const fetchMovies = async () => {
      try {
        const res = await fetch("/api/random");
        if (!res.ok) throw new Error("Failed to fetch movies");

        const data = await res.json();
        console.log("Fetched movies:", data);

        
        const formatted = (data.movies || []).map((movie) => ({
          tmdb_id: movie.tmdb_id,
          imdb_id: movie.imdb_id,
          title: movie.title,
        }));
        setMovies(formatted);

      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="mt-5">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {movies.map((movie, i) => (
          <MovieCard key={i} tmdb={movie.tmdb_id} imdb={movie.imdb_id} title={movie.title} />
        ))}
      </div>
    </div>
  );
}
