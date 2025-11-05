export const runtime = "nodejs";

export async function GET() {
  // Ensure MongoDB URI exists
  if (!process.env.MONGODB_URI) {
    return new Response(
      JSON.stringify({
        error: "MONGODB_URI is not set. Add it to .env.local and restart.",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const { default: clientPromise } = await import("@/lib/mongodb");
    const client = await clientPromise;
    const db = client.db("theeyettar");
    const collection = db.collection("moviedb");

    // Sample 20 random movies, project only the needed fields
    const randomDocs = await collection
      .aggregate([
        { $sample: { size: 20 } },
        {
          $project: {
            _id: 0,
            tmdb_id: 1,
            imdb_id: 1,
            title: 1,
          },
        },
      ])
      .toArray();

    // Filter and format the results
    const movies = randomDocs
      .filter((doc) => doc.tmdb_id)
      .map((doc) => ({
        tmdb_id: doc.tmdb_id.toString(),
        imdb_id: doc.imdb_id || null,
        title: doc.title || "Untitled",
      }));

    if (movies.length === 0) {
      return new Response(
        JSON.stringify({ error: "No movies found in MongoDB" }),
        {
          status: 404,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    return new Response(JSON.stringify({ movies }), {
      status: 200,
      headers: { 
        "Content-Type": "application/json",
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600"
      },
    });
  } catch (err) {
    console.error("MongoDB request failed:", err);
    return new Response(
      JSON.stringify({ error: "Failed to fetch from MongoDB" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
