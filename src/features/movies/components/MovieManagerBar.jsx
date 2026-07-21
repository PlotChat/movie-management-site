import Badge from '../../../components/ui/Badge';

export const MovieManagerBar = ({ movie }) => {
  return (
    <div className="bg-origin w-full py-2 text-center text-text-origin font-bold flex justify-center items-center gap-4 shadow-md sticky top-16 z-40">
      <span>Manager Mode - Be careful with changes</span>
      <Badge variant={movie.status === 'published' ? 'success' : movie.status === 'archived' ? 'danger' : 'warning'}>{movie.status}</Badge>
    </div>
  );
};
