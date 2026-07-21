import { useState, useEffect } from "react";
import { useMovies } from "../../movies/hooks/useMovies";
import { useCategories } from "../../categories/hooks/useCategories";
import { useRatings } from "../../movies/hooks/useRatings";
import api from "../../../utils/axios";

export const useHomepageData = () => {
    const { movies: allMovies } = useMovies(null, 1, 100);
    const { categories } = useCategories();
    
    const firstFew = allMovies.length >= 4 ? allMovies.slice(0, 4) : allMovies;
    const first = firstFew.length > 0 ? firstFew[0] : null;

    const { fetchMovieRatings } = useRatings();
    const [firstRating, setFirstRating] = useState(0);
    const [topRated, setTopRated] = useState([]);

    useEffect(() => {
        const getRating = async () => {
            if (first?.id) {
                const data = await fetchMovieRatings(first.id);
                setFirstRating(data.average);
            }
        };

        getRating();
    }, [first?.id, fetchMovieRatings]); 

    useEffect(() => {
        const fetchTopRated = async () => {
            try {
                const [moviesRes, ratingsRes] = await Promise.all([
                    api.get('/movies?status=published'),
                    api.get('/ratings')
                ]);
                const movies = moviesRes.data;
                const ratings = ratingsRes.data;
                
                const movieScores = {};
                ratings.forEach(r => {
                    if (!movieScores[r.movieId]) {
                        movieScores[r.movieId] = { total: 0, count: 0 };
                    }
                    movieScores[r.movieId].total += r.rating;
                    movieScores[r.movieId].count += 1;
                });

                const moviesWithScore = movies.map(m => ({
                    ...m,
                    averageRating: movieScores[m.id] ? (movieScores[m.id].total / movieScores[m.id].count) : 0
                }));

                moviesWithScore.sort((a, b) => b.averageRating - a.averageRating);
                setTopRated(moviesWithScore.slice(0, 10));
            } catch (error) {
                console.error("Failed to fetch top rated", error);
            }
        };
        fetchTopRated();
    }, []);

    return { allMovies, categories, first, firstRating, firstFew, topRated };
};
