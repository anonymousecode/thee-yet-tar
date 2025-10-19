export async function GET(request, ctx){

    const {id} = await ctx.params;
    const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`,{
        headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_HOME_TMDB_API_KEY}`,
            Accept: 'application/json',
    },
    next: {revalidate: 86400},
    });
    if(!res.ok){
        return new Response("Not Found", {status: 404});
    }
    const {poster_path,title} = await res.json();
    return Response.json({poster_path,title});
}