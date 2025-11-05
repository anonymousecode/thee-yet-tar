import MovieCard from "./components/moviecard";

// Force dynamic rendering for fresh data on each request
export const dynamic = 'force-dynamic';

export default async function Home() {
  let movies = [];
  let error = null;

  try {
    // Use environment variable or construct URL for server-side fetch
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 
                   (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');
    
    const res = await fetch(`${baseUrl}/api/random`, {
      cache: 'no-store', // Always get fresh data
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch movies: ${res.status}`);
    }

    const data = await res.json();
    console.log("Fetched movies:", data);

    movies = (data.movies || []).map((movie) => ({
      tmdb_id: movie.tmdb_id,
      imdb_id: movie.imdb_id,
      title: movie.title,
    }));
  } catch (err) {
    console.error("Error fetching movies:", err);
    error = err.message;
  }

  // Handle error state
  if (error) {
    return (
      <div className="mt-5 text-center">
        <p className="text-red-500">Error loading movies: {error}</p>
        <p className="text-sm text-gray-500 mt-2">Please try refreshing the page</p>
      </div>
    );
  }

  // Handle empty state
  if (movies.length === 0) {
    return (
      <div className="mt-5 text-center">
        <p className="text-gray-500">No movies found</p>
      </div>
    );
  }

  return (
    <div className="mt-5">
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {movies.map((movie, i) => (
          <MovieCard 
            key={movie.tmdb_id || i} 
            tmdb={movie.tmdb_id} 
            imdb={movie.imdb_id} 
            title={movie.title} 
          />
        ))}
      </div>
    </div>
  );
}
