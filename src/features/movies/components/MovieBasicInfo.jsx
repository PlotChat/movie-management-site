import Badge from '../../../components/ui/Badge';

export const MovieBasicInfo = ({ movie, allCategories }) => {
  return (
    <>
      <h1 className="text-4xl font-black text-white">{movie.title}</h1>
      <div className="flex gap-4 text-stone-400 font-medium">
        <span>{movie.releaseDate}</span>
        <span>•</span>
        <span>{movie.runtimeMinutes} min</span>
        <span>•</span>
        <span>{movie.contentRating}</span>
      </div>
      <p className="text-lg text-white leading-relaxed mt-4">{movie.description}</p>
      <div className="mt-4">
        <h3 className="font-bold text-white mb-2">Director</h3>
        <p className="text-white text-base">{movie.director}</p>
      </div>
      
      {/* Categories View */}
      <div className="mt-4 flex gap-2 flex-wrap">
        {movie.categoryIds?.map(catId => {
          const cat = allCategories.find(c => c.id === catId);
          return cat ? <Badge key={catId} variant="primary">{cat.name}</Badge> : null;
        })}
      </div>
    </>
  );
};
