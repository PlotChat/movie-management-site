import { Link } from 'react-router';
import { Card, CardImageWrapper, CardImage, CardContentWrapper, CardHeader, CardBody, CardFooter } from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import { useCategories } from '../../categories/hooks/useCategories';

export const MovieCard = ({ movie, isColumn = true, linkClasses, cardClasses }) => {
  const { categories } = useCategories();
  
  return (
    <Link to={`/movies/${movie.id}`} className={`block ${isColumn && "h-120"} cursor-pointer ${linkClasses}`}>
      <Card isColumn={isColumn} className={`h-full border-transparent ${cardClasses}`}>
        <CardImageWrapper>
          <CardImage src={movie.posterUrl} className={"rounded-2xl"} alt={movie.title} />
        </CardImageWrapper>
        <CardContentWrapper>
          <CardHeader className='truncate'>{movie.title}</CardHeader>
          <CardBody>{movie.description}</CardBody>
          <CardFooter className="bg-transparent flex flex-wrap gap-2 mt-2">
            {movie.categoryIds?.map(catId => {
              const cat = categories.find(c => c.id === catId);
              return cat ? (
                <Badge key={catId} variant="primary" className="text-xs border-white/70 text-white/70 border px-2 py-0.5">
                  {cat.name}
                </Badge>
              ) : null;
            })}
          </CardFooter>
        </CardContentWrapper>
      </Card>
    </Link>
  );
};
