"use client";
import { useState, useEffect, use } from "react";

export default function Page({ params }) {

    const resolvedParams = use(params);
    const id = resolvedParams.id;
    
    const [youtubeUrl,setYoutubeUrl] = useState(null);

      useEffect(() => {
    // Only run if id exists
    if (!id) return;

    const fetchYoutubeUrl = async () => {
      try {
        const res = await fetch("/tmdb.json"); // your JSON file
        const data = await res.json();

        // Find the movie object that matches the id
        const movie = data.find(
          (x) => x.tmdb_id == id || x.id == id
        );

        // Set YouTube URL if available
        if (movie && movie.youtube_url) {
          setYoutubeUrl(movie.youtube_url);
        } else {
          setYoutubeUrl(null);
        }
      } catch (err) {
        console.error("Error fetching YouTube URL:", err);
        setYoutubeUrl(null);
      }
    };

    console.log("Fetching YouTube URL for ID:", id);


    fetchYoutubeUrl();
  }, [id]);
    return (

        <div>
            {youtubeUrl ? (
              <iframe
                src={youtubeUrl.replace("watch?v=", "embed/")}
                width="100%"
                height="600px"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              ></iframe>
            ) : (
              <p>No video available</p>
            )}
            
        </div>
    )
}