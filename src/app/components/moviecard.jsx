"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function MovieCard({ tmdb, imdb, title }) {
  const [poster, setPoster] = useState(null);

  useEffect(() => {
    const fetchPoster = async () => {
      try {
        // Try TMDB first
        const res = await fetch(`/api/tmdb/poster/${tmdb}`);
        const data = await res.json();

        if (data.poster_path) {
          setPoster(`https://image.tmdb.org/t/p/w500${data.poster_path}`);
          return;
        }

        // If TMDB has no poster, use OMDB
        if (imdb) {
          const omdbRes = await fetch(
            `https://www.omdbapi.com/?i=${imdb}&apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}`
          );
          const omdbData = await omdbRes.json();
          if (omdbData?.Poster && omdbData.Poster !== "N/A") {
            setPoster(omdbData.Poster);
          }
        }
      } catch (error) {
        console.error("Error fetching poster:", error);
      }
    };

    if (tmdb || imdb) fetchPoster();
  }, [tmdb, imdb]);

  return (
    <div className="card rounded-lg shadow-lg overflow-hidden mx-auto hover:scale-105 transition-transform duration-300">
      <Link href={`/movies/${tmdb}`}>
        {poster ? (
          <Image
            src={poster}
            width={185}
            height={278}
            alt={title || "Movie poster"}
            className="object-cover w-[185px] h-[278px]"
            loading="lazy"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
          />
        ) : (
          <div className="bg-gray-200 w-[185px] h-[278px] flex items-center justify-center">
            <p className="text-gray-500 text-sm text-center px-2">No Image</p>
          </div>
        )}
      </Link>
    </div>
  );
}
