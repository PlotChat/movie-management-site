const fs = require('fs');

const dbPath = 'database.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const updates = {
  "Interstellar": "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
  "Pulp Fiction": "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg",
  "Gladiator": "https://upload.wikimedia.org/wikipedia/en/f/fb/Gladiator_%282000_film_poster%29.png",
  "Avatar": "https://upload.wikimedia.org/wikipedia/en/b/b0/Avatar-Teaser-Poster.jpg",
  "Jurassic Park": "https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg",
  "The Shawshank Redemption": "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
  "Terminator 2: Judgment Day": "https://upload.wikimedia.org/wikipedia/en/8/85/Terminator2poster.jpg"
};

let count = 0;
db.movies = db.movies.map(movie => {
  if (updates[movie.title]) {
    movie.posterUrl = updates[movie.title];
    count++;
  }
  return movie;
});

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log(`Updated ${count} movie posters!`);
