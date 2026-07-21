import { useEffect, useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useMovieDetails } from '../features/movies/hooks/useMovieDetails';
import { useRatings } from '../features/movies/hooks/useRatings';
import { AuthContext } from '../context/AuthContext';
import { Container } from '../components/global/Container';
import Button from '../components/ui/Button';

// Imported modular components
import { MovieManagerBar } from '../features/movies/components/MovieManagerBar';
import { MovieBanner } from '../features/movies/components/MovieBanner';
import { MovieBasicInfo } from '../features/movies/components/MovieBasicInfo';
import { MovieEditForm } from '../features/movies/components/MovieEditForm';
import { MovieCastSection } from '../features/movies/components/MovieCastSection';
import { StarRating } from '../features/movies/components/StarRating';

const MovieDetailsPage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const isManager = user?.role === 'MANAGER';
  
  const { 
    movie, 
    cast, 
    allCategories, 
    allCastMembers, 
    loading: movieLoading, 
    fetchMovie, 
    updateMovie, 
    updateStatus,
    addCastMember,
    removeCastMember
  } = useMovieDetails(id);

  const { fetchMovieRatings, fetchUserRating, submitRating } = useRatings();

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [selectedCast, setSelectedCast] = useState('');
  const [selectedRole, setSelectedRole] = useState('');

  const [ratingData, setRatingData] = useState({ average: 0, count: 0 });
  const [userRating, setUserRating] = useState(null);

  useEffect(() => {
    fetchMovie();
  }, [fetchMovie]);

  useEffect(() => {
    const loadRatings = async () => {
      const data = await fetchMovieRatings(id);
      setRatingData({ average: data.average, count: data.count });
      
      if (user) {
        const uRating = await fetchUserRating(id, user.id);
        setUserRating(uRating);
      }
    };
    if (id) loadRatings();
  }, [id, user, fetchMovieRatings, fetchUserRating]);

  useEffect(() => {
    if (movie) setFormData(movie);
  }, [movie]);

  const handleRate = async (rating) => {
    const success = await submitRating(id, user.id, rating);
    if (success) {
      setUserRating(rating);
      const data = await fetchMovieRatings(id);
      setRatingData({ average: data.average, count: data.count });
    }
  };

  if (movieLoading || !movie) return <Container className="py-20 text-center">Loading...</Container>;

  // Non-managers cannot view drafted or archived movies
  if (!isManager && movie.status !== 'published') {
    return <Container className="py-20 text-center">Movie not found.</Container>;
  }

  const handleSave = () => {
    updateMovie(formData);
    setEditMode(false);
  };

  const handleAddCategory = (e) => {
    const catId = e.target.value;
    if (catId && !formData.categoryIds?.includes(catId)) {
      setFormData(prev => ({
        ...prev,
        categoryIds: [...(prev.categoryIds || []), catId]
      }));
    }
  };

  const handleRemoveCategory = (catId) => {
    setFormData(prev => ({
      ...prev,
      categoryIds: prev.categoryIds.filter(id => id !== catId)
    }));
  };

  const handleAddCast = () => {
    if (selectedCast && selectedRole) {
      addCastMember(selectedCast, selectedRole);
      setSelectedCast('');
      setSelectedRole('');
    }
  };

  return (
    <div className="bg-origin min-h-screen pb-20">
      {isManager && (
        <MovieManagerBar movie={movie} />
      )}

      <MovieBanner movie={movie} />

      <Container className="relative">
        <div className=" rounded-2xl shadow-xl p-8 flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 shrink-0">
            <img src={movie.posterUrl} alt={movie.title} className="w-full rounded-xl shadow-lg" />
          </div>

          <div className="w-full md:w-2/3 flex flex-col gap-4">
            {isManager && (
              <div className="flex justify-between items-center mb-4 border-b pb-4">
                <h2 className="text-2xl font-bold text-white">Edit Details</h2>
                {editMode ? (
                  <div className="flex gap-2">
                    <Button variant="none" className="border border-stone-300 text-sm px-4 rounded-xl" onClick={() => { setEditMode(false); setFormData(movie); }}>Cancel</Button>
                    <Button variant="primary" className="text-sm" onClick={handleSave}>Save</Button>
                  </div>
                ) : (
                  <div className="flex gap-2 items-center">
                    <Button variant="outline" className="text-sm px-3 py-1.5 border text-white border-stone-300 rounded-lg" onClick={() => updateStatus('published')}>Publish</Button>
                    <Button variant="outline" className="text-sm px-3 py-1.5 border text-white border-stone-300 rounded-lg" onClick={() => updateStatus('drafted')}>Draft</Button>
                    <Button variant="outline" className="text-sm px-3 py-1.5 border text-white border-stone-300 rounded-lg" onClick={() => updateStatus('archived')}>Archive</Button>
                    <Button variant="primary" className="text-sm" onClick={() => setEditMode(true)}>Edit Mode</Button>
                  </div>
                )}
              </div>
            )}

            {!editMode ? (
              <>
                <MovieBasicInfo movie={movie} allCategories={allCategories} />
                <div className="mt-4 border-t pt-4 border-stone-100">
                  <h3 className="font-bold text-white mb-1">User Rating</h3>
                  <StarRating 
                    averageRating={ratingData.average} 
                    totalRatings={ratingData.count} 
                    userRating={userRating} 
                    onRate={handleRate} 
                  />
                </div>
              </>
            ) : (
              <MovieEditForm 
                formData={formData} 
                setFormData={setFormData} 
                allCategories={allCategories} 
                handleRemoveCategory={handleRemoveCategory}
                handleAddCategory={handleAddCategory}
              />
            )}
          </div>
        </div>

        <MovieCastSection 
          cast={cast} 
          isManager={isManager} 
          editMode={editMode} 
          removeCastMember={removeCastMember} 
          allCastMembers={allCastMembers} 
          selectedCast={selectedCast} 
          setSelectedCast={setSelectedCast} 
          selectedRole={selectedRole} 
          setSelectedRole={setSelectedRole} 
          handleAddCast={handleAddCast} 
        />
      </Container>
    </div>
  );
};

export default MovieDetailsPage;
