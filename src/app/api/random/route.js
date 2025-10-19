export const runtime = "nodejs";

export async function GET() {
  // Enforce MongoDB-only behavior
  if (!process.env.MONGODB_URI) {
    return new Response(
      JSON.stringify({ error: "MONGODB_URI is not set. Add it to .env.local and restart." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const { default: clientPromise } = await import("@/lib/mongodb");
    const client = await clientPromise;
    const db = client.db("theeyettar");
    const collection = db.collection("tmdb_movies");

    const randomDoc = await collection.aggregate([{ $sample: { size: 20 } }]).toArray();
    const randomIds = randomDoc.map(doc => doc.tmdb_id?.toString()).filter(Boolean);

    if (randomIds.length === 0) {
      return new Response(JSON.stringify({ error: "No movie found in MongoDB" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ids: randomIds }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("MongoDB request failed:", err);
    return new Response(JSON.stringify({ error: "Failed to fetch from MongoDB" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
