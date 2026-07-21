export const MovieBanner = ({ movie }) => {
  return (
    <div className="relative w-full h-[50vh] bg-stone-900 overflow-hidden">
      {movie.trailerUrl ? (
        <iframe 
          src={movie.trailerUrl} 
          className="w-full h-full object-cover opacity-80"
          title="Trailer"
          allowFullScreen
        ></iframe>
      ) : (
        <img src={movie.posterUrl} className="w-full h-full object-cover opacity-60 blur-sm" alt={movie.title} />
      )}
    </div>
  );
};
