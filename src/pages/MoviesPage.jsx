import { useSearchParams } from 'react-router';
import { useMovies } from '../features/movies/hooks/useMovies';
import { Container } from '../components/global/Container';
import { CategoryPills } from '../features/categories/components/CategoryPills';
import { MovieCard } from '../features/movies/components/MovieCard';
import Button from '../components/ui/Button';
import { FaChevronLeft, FaChevronRight, FaSearch } from "react-icons/fa";

const MoviesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  const searchQuery = searchParams.get('search') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  const { movies, loading, totalPages, totalCount } = useMovies(categoryId, page, 8, searchQuery);

  const handleSearch = (e) => {
    const params = new URLSearchParams(searchParams);
    if (e.target.value) {
      params.set('search', e.target.value);
    } else {
      params.delete('search');
    }
    params.set('page', '1');
    setSearchParams(params);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage.toString());
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen py-12">
      <Container>
        <div className="mb-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <CategoryPills currentCategory={categoryId} />
            <div className="relative w-full md:w-72">
              <div className="absolute inset-y-0 left-0.5 pl-3 flex items-center pointer-events-none text-origin-subtle">
                <FaSearch className='text-base' />
              </div>
              <input
                type="text"
                placeholder={"Search movies..."}
                value={searchQuery}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 border text-base py-2 border-origin-subtle rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-origin bg-white shadow-sm transition-all"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-origin-subtle">Loading movies...</div>
        ) : (
          <>
            <div className="mb-6 text-stone-600 font-medium">
              Showing {movies.length} of {totalCount} movies
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {movies.map(movie => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>

            {movies.length === 0 && (
              <div className="text-center py-20 text-stone-500 bg-white rounded-xl shadow-sm border border-stone-200">
                No movies found for this category.
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <Button 
                  variant="outline" 
                  className="px-3 py-2 border border-stone-300 rounded-lg"
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                >
                  <FaChevronLeft className="mr-2" /> Prev
                </Button>
                
                <span className="font-bold text-stone-700">
                  Page {page} of {totalPages}
                </span>
                
                <Button 
                  variant="outline" 
                  className="px-3 py-2 border border-stone-300 rounded-lg"
                  onClick={() => handlePageChange(page + 1)}
                  disabled={page === totalPages}
                >
                  Next <FaChevronRight className="ml-2" />
                </Button>
              </div>
            )}
          </>
        )}
      </Container>
    </div>
  );
};

export default MoviesPage;
