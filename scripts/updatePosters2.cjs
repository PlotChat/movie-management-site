const fs = require('fs');

const dbPath = 'database.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const updates = {
  "Avatar": "https://m.media-amazon.com/images/M/MV5BMjEyOTYyMzUxNl5BMl5BanBnXkFtZTcwNTg0MTUzNA@@._V1_.jpg",
  "Terminator 2: Judgment Day": "https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=500&auto=format&fit=crop&q=60"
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
