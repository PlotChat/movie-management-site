const fs = require('fs');

const dbPath = 'database.json';
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// We will keep only m1 (Inception) and m2 (The Matrix) if they exist, or just wipe and recreate them to be safe.
const realMovies = [
  {
    title: "Inception",
    releaseDate: "2010-07-16",
    runtimeMinutes: 148,
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
    director: "Christopher Nolan",
    contentRating: "PG-13",
    boxOfficeRevenue: 836800000,
    categoryIds: ["g1", "g3", "g4"],
    productionCompanyIds: ["p1"],
    status: "drafted"
  },
  {
    title: "The Matrix",
    releaseDate: "1999-03-31",
    runtimeMinutes: 136,
    description: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
    posterUrl: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    trailerUrl: "https://www.youtube.com/embed/vKQi3bBA1y8",
    director: "Lana Wachowski, Lilly Wachowski",
    contentRating: "R",
    boxOfficeRevenue: 467000000,
    categoryIds: ["g1", "g3"],
    productionCompanyIds: ["p3"],
    status: "published"
  },
  {
    title: "Interstellar",
    releaseDate: "2014-11-07",
    runtimeMinutes: 169,
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QlsUUHXjNPExFcjxTXylBg2.jpg",
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
    director: "Christopher Nolan",
    contentRating: "PG-13",
    boxOfficeRevenue: 701800000,
    categoryIds: ["g2", "g3"],
    productionCompanyIds: ["p1", "p3"],
    status: "published"
  },
  {
    title: "The Dark Knight",
    releaseDate: "2008-07-18",
    runtimeMinutes: 152,
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
    director: "Christopher Nolan",
    contentRating: "PG-13",
    boxOfficeRevenue: 1004900000,
    categoryIds: ["g1", "g2", "g4"],
    productionCompanyIds: ["p3"],
    status: "published"
  },
  {
    title: "Pulp Fiction",
    releaseDate: "1994-10-14",
    runtimeMinutes: 154,
    description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    posterUrl: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPbOYKQssz6.jpg",
    trailerUrl: "https://www.youtube.com/embed/s7EdQ4FqbhY",
    director: "Quentin Tarantino",
    contentRating: "R",
    boxOfficeRevenue: 213900000,
    categoryIds: ["g2", "g4"],
    productionCompanyIds: ["p2"],
    status: "published"
  },
  {
    title: "Gladiator",
    releaseDate: "2000-05-05",
    runtimeMinutes: 155,
    description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
    posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRWGIl3kkgoJL38wUPE5U3X.jpg",
    trailerUrl: "https://www.youtube.com/embed/owK1qxDselE",
    director: "Ridley Scott",
    contentRating: "R",
    boxOfficeRevenue: 460500000,
    categoryIds: ["g1", "g2"],
    productionCompanyIds: ["p4"],
    status: "published"
  },
  {
    title: "Avatar",
    releaseDate: "2009-12-18",
    runtimeMinutes: 162,
    description: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
    posterUrl: "https://image.tmdb.org/t/p/w500/kyeqWdyUHPObf33X39o48O2dO1.jpg",
    trailerUrl: "https://www.youtube.com/embed/5PSNL1qE6VY",
    director: "James Cameron",
    contentRating: "PG-13",
    boxOfficeRevenue: 2847246203,
    categoryIds: ["g1", "g3"],
    productionCompanyIds: ["p2"],
    status: "published"
  },
  {
    title: "Jurassic Park",
    releaseDate: "1993-06-11",
    runtimeMinutes: 127,
    description: "A pragmatic paleontologist touring an almost complete theme park on an island in Central America is tasked with protecting a couple of kids after a power failure causes the park's cloned dinosaurs to run loose.",
    posterUrl: "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU48eKziN465K.jpg",
    trailerUrl: "https://www.youtube.com/embed/QDatC4jeWWY",
    director: "Steven Spielberg",
    contentRating: "PG-13",
    boxOfficeRevenue: 1029153882,
    categoryIds: ["g1", "g3", "g4"],
    productionCompanyIds: ["p4"],
    status: "published"
  },
  {
    title: "The Silence of the Lambs",
    releaseDate: "1991-02-14",
    runtimeMinutes: 118,
    description: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer, a madman who skins his victims.",
    posterUrl: "https://image.tmdb.org/t/p/w500/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg",
    trailerUrl: "https://www.youtube.com/embed/W6Mm8Sbe__o",
    director: "Jonathan Demme",
    contentRating: "R",
    boxOfficeRevenue: 272742922,
    categoryIds: ["g2", "g4"],
    productionCompanyIds: ["p3"],
    status: "published"
  },
  {
    title: "Blade Runner 2049",
    releaseDate: "2017-10-06",
    runtimeMinutes: 164,
    description: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
    posterUrl: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    trailerUrl: "https://www.youtube.com/embed/gCcx85zbxz4",
    director: "Denis Villeneuve",
    contentRating: "R",
    boxOfficeRevenue: 259239658,
    categoryIds: ["g1", "g2", "g3"],
    productionCompanyIds: ["p3"],
    status: "published"
  },
  {
    title: "Avengers: Endgame",
    releaseDate: "2019-04-26",
    runtimeMinutes: 181,
    description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
    posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    trailerUrl: "https://www.youtube.com/embed/TcMBFSGVi1c",
    director: "Anthony Russo, Joe Russo",
    contentRating: "PG-13",
    boxOfficeRevenue: 2797800564,
    categoryIds: ["g1", "g3"],
    productionCompanyIds: ["p1", "p2"],
    status: "published"
  },
  {
    title: "Fight Club",
    releaseDate: "1999-10-15",
    runtimeMinutes: 139,
    description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    posterUrl: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
    trailerUrl: "https://www.youtube.com/embed/qtRKdVHc-cE",
    director: "David Fincher",
    contentRating: "R",
    boxOfficeRevenue: 100853753,
    categoryIds: ["g2", "g4"],
    productionCompanyIds: ["p2"],
    status: "published"
  },
  {
    title: "Mad Max: Fury Road",
    releaseDate: "2015-05-15",
    runtimeMinutes: 120,
    description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.",
    posterUrl: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    trailerUrl: "https://www.youtube.com/embed/hEJnMQG9ev8",
    director: "George Miller",
    contentRating: "R",
    boxOfficeRevenue: 374736354,
    categoryIds: ["g1", "g3"],
    productionCompanyIds: ["p3"],
    status: "published"
  },
  {
    title: "The Shawshank Redemption",
    releaseDate: "1994-09-23",
    runtimeMinutes: 142,
    description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    posterUrl: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEN41.jpg",
    trailerUrl: "https://www.youtube.com/embed/6hB3S9bIaco",
    director: "Frank Darabont",
    contentRating: "R",
    boxOfficeRevenue: 28341469,
    categoryIds: ["g2"],
    productionCompanyIds: ["p3"],
    status: "published"
  },
  {
    title: "Terminator 2: Judgment Day",
    releaseDate: "1991-07-03",
    runtimeMinutes: 137,
    description: "A cyborg, identical to the one who failed to kill Sarah Connor, must now protect her ten year old son John from a more advanced and powerful cyborg.",
    posterUrl: "https://image.tmdb.org/t/p/w500/we7wGvlvtDMe3L5aB8k36D7k9tT.jpg",
    trailerUrl: "https://www.youtube.com/embed/CRRlbK5w8AE",
    director: "James Cameron",
    contentRating: "R",
    boxOfficeRevenue: 520881154,
    categoryIds: ["g1", "g3", "g4"],
    productionCompanyIds: ["p1", "p3"],
    status: "published"
  }
];

// Generate final array of movies
const finalMovies = realMovies.map((m, index) => ({
  ...m,
  id: `m${index + 1}`
}));

db.movies = finalMovies;
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
console.log(`Replaced database with ${finalMovies.length} real movies!`);
