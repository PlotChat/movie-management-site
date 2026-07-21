import { useState } from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';
import { useAuth } from '../../authenticate/hooks/useAuth';

export const StarRating = ({ 
  averageRating = 0, 
  totalRatings = 0, 
  userRating = null, 
  onRate = () => {} 
}) => {
  const { user } = useAuth();
  const [hoveredStar, setHoveredStar] = useState(null);
  
  // What to display: user's rating, hovered rating, or the average rating (rounded)
  const displayRating = hoveredStar !== null 
    ? hoveredStar 
    : (userRating !== null ? userRating : Math.round(averageRating));

  const handleMouseEnter = (index) => {
    if (user) setHoveredStar(index);
  };

  const handleMouseLeave = () => {
    if (user) setHoveredStar(null);
  };

  const handleClick = (index) => {
    if (user) onRate(index);
    else alert('Please log in to rate this movie!');
  };

  return (
    <div className="flex flex-col gap-1 mt-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((index) => (
          <span 
            key={index}
            className={`text-2xl transition-colors duration-200 ${user ? 'cursor-pointer' : 'cursor-default'}`}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleClick(index)}
          >
            {index <= displayRating ? (
              <FaStar className="text-yellow-400 drop-shadow-sm" />
            ) : (
              <FaRegStar className="text-white" />
            )}
          </span>
        ))}
        
        {/* If there is an average rating, display it */}
        {totalRatings > 0 && (
          <span className="ml-3 text-white font-bold text-lg">
            {averageRating} <span className="text-sm font-normal text-white">/ 5 ({totalRatings} ratings)</span>
          </span>
        )}
        {totalRatings === 0 && (
          <span className="ml-3 text-sm text-stone-400 italic">No ratings yet</span>
        )}
      </div>
      
      {/* Subtext to guide the user */}
      <div className="text-xs text-stone-300 min-h-4">
        {userRating && hoveredStar === null && <span>You rated this movie {userRating} stars</span>}
        {!userRating && !user && <span>Log in to add your rating</span>}
        {!userRating && user && hoveredStar === null && <span>Click to rate this movie!</span>}
      </div>
    </div>
  );
};
