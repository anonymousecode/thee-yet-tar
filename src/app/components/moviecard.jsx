"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function MovieCard({ id, youtube_url }) {

  const [poster, setPoster] = useState(null);
  const [title, setTitle] = useState(null);

  useEffect(() => {
    const fetchPosters = async () => {
      try {
        const res = await fetch(`/api/tmdb/poster/${id}`);
        const data = await res.json();
        
        setTitle(data.title);
        // If TMDB API returns just poster_path, add base URL
        if (data.poster_path) {
          setPoster(`https://image.tmdb.org/t/p/w500${data.poster_path}`);
        } else {
          setPoster(null);
        }
      } catch (error) {
        console.error("Error fetching poster:", error);
      }
    };

    if (id) fetchPosters();
  }, [id]);

  return (
    <div>
      <div className="card rounded-lg shadow-lg overflow-hidden mx-auto">
        <Link href={{pathname : `/movies/${id}`}} >
          {poster ? (
            <img src={poster}  width={185} height={278} alt={title} />
          ) : (
            <div className="bg-gray-200 w-[185px] h-[278px] flex items-center justify-center">
              <p className="text-gray-500 text-sm">No Image</p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}
