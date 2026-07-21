import { useNavigate } from "react-router";
import { FaStar } from "react-icons/fa";
import { MovieCard } from "../../movies/components/MovieCard";

export const HeroSection = ({ first, firstRating, firstFew }) => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col md:flex-row gap-5 md:h-130">
            {first && (
                <div
                    className="w-full md:w-[70%] h-100 md:h-full min-h-0 cursor-pointer relative rounded-[2.8rem] overflow-hidden group"
                    onClick={() => navigate(`/movies/${first.id}`)}
                >
                    <img
                        src={first.posterUrl}
                        className="brightness-75 group-hover:brightness-85 transition-all duration-300 absolute inset-0 object-cover object-top h-full w-full"
                        alt={first.title}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent"></div>
                    <div className="text-2xl text-white absolute inset-10 flex items-end">
                        <div className="space-y-2">
                            <span className="text-lg md:text-xl font-medium text-white/80 block">{first.releaseDate.slice(0, 4)}</span>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-wider drop-shadow-lg">
                                {first.title}
                            </h1>
                            <span className="flex items-center gap-2 text-xl font-semibold">
                                <FaStar className="text-yellow-400 drop-shadow-md" />
                                {firstRating}
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {firstFew.length > 1 && (
                <div className="w-full md:w-[30%] flex flex-col md:h-full gap-3 text-text-origin">
                    <h1 className="ms-2 md:ms-5 mt-5 md:mt-0 font-bold text-xl text-white/90">Now Watching</h1>
                    {firstFew.map((m, index) => {
                        if (index === 0) return null;
                        return (
                            <MovieCard
                                key={m.id}
                                movie={m}
                                isColumn={false}
                                linkClasses="min-h-0 min-w-0"
                                cardClasses={"p-0 bg-transparent hover:bg-white/5 transition-colors rounded-xl border-none"}
                            />
                        );
                    })}
                </div>
            )}
        </div>
    );
};
