const fs = require('fs');

const dbPath = 'database.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

const categories = db.categories.map(c => c.id);
const productionCompanies = db.productionCompanies.map(p => p.id);

const adjectives = ['Dark', 'Lost', 'Hidden', 'Secret', 'Silent', 'Fatal', 'Eternal', 'Golden', 'Crimson', 'Shadow'];
const nouns = ['City', 'Empire', 'Knight', 'Star', 'Ocean', 'Dream', 'Dawn', 'Echo', 'Horizon', 'Legend'];
const directors = ['Christopher Nolan', 'Steven Spielberg', 'Quentin Tarantino', 'Martin Scorsese', 'Ridley Scott', 'Denis Villeneuve'];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomCategories() {
  const count = Math.floor(Math.random() * 3) + 1;
  const shuffled = categories.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

for (let i = 0; i < 50; i++) {
  const newId = `m${db.movies.length + 1 + i}`;
  db.movies.push({
    id: newId,
    title: `The ${getRandomItem(adjectives)} ${getRandomItem(nouns)}`,
    releaseDate: `202${Math.floor(Math.random() * 6)}-0${Math.floor(Math.random() * 9) + 1}-15`,
    runtimeMinutes: Math.floor(Math.random() * 60) + 90,
    description: "An incredible journey through a fascinating story filled with unexpected twists and turns.",
    posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    director: getRandomItem(directors),
    contentRating: getRandomItem(['PG-13', 'R', 'PG']),
    boxOfficeRevenue: Math.floor(Math.random() * 900000000) + 10000000,
    categoryIds: getRandomCategories(),
    productionCompanyIds: [getRandomItem(productionCompanies)],
    status: "published"
  });
}

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log('Added 50 movies!');
