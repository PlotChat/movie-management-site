const fs = require('fs');

const dbPath = 'database.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

db.ratings = [];

const users = db.users.map(u => u.id);
const movies = db.movies.map(m => m.id);

let ratingIdCounter = 1;

for (const movieId of movies) {
  // Give each movie between 2 and 5 random ratings
  const numRatings = Math.floor(Math.random() * 4) + 2;
  const selectedUsers = [...users].sort(() => 0.5 - Math.random()).slice(0, numRatings);
  
  for (const userId of selectedUsers) {
    // Generate a rating between 3 and 5 (highly rated movies)
    const ratingValue = Math.floor(Math.random() * 3) + 3;
    db.ratings.push({
      id: `rt${ratingIdCounter++}`,
      movieId,
      userId,
      rating: ratingValue
    });
  }
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log(`Seeded ${db.ratings.length} ratings successfully!`);
