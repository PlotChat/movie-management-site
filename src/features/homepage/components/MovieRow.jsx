import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { MovieCard } from "../../movies/components/MovieCard";

export const MovieRow = ({ title, movies }) => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollAmount = clientWidth * 0.8;
            scrollRef.current.scrollTo({
                left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
                behavior: "smooth"
            });
        }
    };

    if (!movies || movies.length === 0) return null;
    return (
        <div className="px-5 group/row">
            <div className="flex items-center justify-between mb-6 px-2">
                <h2 className="text-2xl md:text-3xl font-semibold text-white tracking-wide">{title}</h2>
                <div className="hidden md:flex gap-3 transition-all duration-300">
                    <button 
                        onClick={() => scroll("left")}
                        className="bg-white/5 hover:bg-white/30 text-text-origin rounded-full p-3 backdrop-blur-md transition-all border border-origin-subtle cursor-pointer"
                    >
                        <FaChevronLeft size={16} />
                    </button>
                    <button 
                        onClick={() => scroll("right")}
                        className="bg-white/5 hover:bg-white/30 text-text-origin rounded-full p-3 backdrop-blur-md transition-all border border-origin-subtle cursor-pointer"
                    >
                        <FaChevronRight size={16} />
                    </button>
                </div>
            </div>
            
            <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto pb-6 snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] px-2 scroll-smooth"
            >
                {movies.map(movie => (
                    <div key={movie.id} className="min-w-60 sm:min-w-70 snap-start">
                        <MovieCard movie={movie} isColumn={true} linkClasses="h-[28rem]" />
                    </div>
                ))}
            </div>
        </div>
    );
};
