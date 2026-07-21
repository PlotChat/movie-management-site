const fs = require('fs');

const dbPath = 'database.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// High-quality unsplash portrait URLs
const portraitUrls = [
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&q=80"
];

const actorNames = [
  "Leonardo DiCaprio", "Brad Pitt", "Margot Robbie", "Tom Hardy", "Scarlett Johansson",
  "Christian Bale", "Morgan Freeman", "Zoe Saldana", "Sam Worthington", "Sigourney Weaver",
  "Jeff Goldblum", "Laura Dern", "Anthony Hopkins", "Jodie Foster", "Harrison Ford",
  "Ryan Gosling", "Robert Downey Jr.", "Chris Evans", "Edward Norton", "Charlize Theron",
  "Tom Hanks", "Tim Robbins", "Arnold Schwarzenegger", "Linda Hamilton"
];

// Rebuild cast members completely
const newCastMembers = actorNames.map((name, index) => ({
  id: `c${index + 1}`,
  name: name,
  photoUrl: portraitUrls[index % portraitUrls.length]
}));

db.castMembers = newCastMembers;

// Rebuild movieCast associations
db.movieCast = [];
let mcCounter = 1;

for (const movie of db.movies) {
  // Give each movie 3 random cast members
  const shuffledCast = [...newCastMembers].sort(() => 0.5 - Math.random());
  const selected = shuffledCast.slice(0, 3);
  
  for (const cast of selected) {
    db.movieCast.push({
      id: `mc${mcCounter++}`,
      movieId: movie.id,
      castMemberId: cast.id,
      role: `Lead Role ${Math.floor(Math.random() * 100)}`
    });
  }
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log(`Seeded ${db.castMembers.length} cast members and ${db.movieCast.length} movie roles!`);
