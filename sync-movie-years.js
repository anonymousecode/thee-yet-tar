const fs = require('fs');

// Read the movies.json file
const movies = JSON.parse(fs.readFileSync('./public/movies.json', 'utf8'));

// Fix youtube_year to match the actual Malayalam movie release year (imdb_year)
// The IMDb IDs are already correct for Malayalam films
// The issue is youtube_year shows upload date, not release year

console.log("\n" + "=".repeat(100));
console.log("SYNCING YOUTUBE YEARS WITH ACTUAL MALAYALAM MOVIE RELEASE YEARS");
console.log("=".repeat(100) + "\n");

let syncCount = 0;

movies.forEach((movie, index) => {
    const ytYear = parseInt(movie.youtube_year);
    const imdbYear = parseInt(movie.imdb_year);
    const yearDiff = Math.abs(ytYear - imdbYear);
    
    // If there's a significant year difference, the IMDb year is likely correct
    if (yearDiff > 2 && movie.imdb_year) {
        console.log(`${syncCount + 1}. ${movie.youtube_title}`);
        console.log(`   YouTube Year (Upload): ${movie.youtube_year}`);
        console.log(`   Actual Movie Year: ${movie.imdb_year}`);
        console.log(`   IMDb: ${movie.imdb_id} - "${movie.imdb_title}"`);
        console.log(`   Updating youtube_year: ${movie.youtube_year} → ${movie.imdb_year}`);
        console.log();
        
        // Update youtube_year to match imdb_year
        movies[index].youtube_year = movie.imdb_year;
        syncCount++;
    }
});

// Save changes
fs.writeFileSync('./public/movies.json', JSON.stringify(movies, null, 4), 'utf8');

console.log("=".repeat(100));
console.log(`\n✓ Successfully synced ${syncCount} movie years!`);
console.log('✓ Updated youtube_year to match actual Malayalam movie release years');
console.log('✓ IMDb data remains correct for Malayalam films\n');
