"use client";
import React, { useState, useEffect } from "react";
import MovieCard from "./components/moviecard";

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await fetch("/api/random"); // your DB API route
        if (!res.ok) throw new Error("Failed to fetch movies");

        const data = await res.json();

        console.log("Fetched movies:", data);

        const ids = data.ids || [];

        // Ensure each movie has an ID
        const formatted = ids.map((id) => ({ id }));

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
          <MovieCard key={i} id={movie.id} />
        ))}
      </div>
    </div>
  );
}
