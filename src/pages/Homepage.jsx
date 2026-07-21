import { CategoryPills } from "../features/categories/components/CategoryPills";
import { MovieRow } from "../features/homepage/components/MovieRow";
import { HeroSection } from "../features/homepage/components/HeroSection";
import { useHomepageData } from "../features/homepage/hooks/useHomepageData";

const Homepage = () => {
    const { allMovies, categories, first, firstRating, firstFew, topRated } = useHomepageData();

    return (
        <div className="pt-10 px-5 sm:px-10 lg:px-15 pb-20">
            <HeroSection first={first} firstRating={firstRating} firstFew={firstFew} />

            <div className="mt-10 flex flex-col gap-8">
                <div className="ms-7">
                    <CategoryPills disableActive={true} />
                </div>
                {topRated.length > 0 && (
                    <MovieRow title="Most Rated" movies={topRated} />
                )}

                {categories.map(category => {
                    const categoryMovies = allMovies.filter(m => m.categoryIds?.includes(category.id));
                    return <MovieRow key={category.id} title={category.name} movies={categoryMovies} />;
                })}
            </div>
        </div>
    );
};

export default Homepage;