import Button from "../../../components/ui/Button";
import { useCategories } from "../hooks/useCategories";

export const CategoryPills = ({ currentCategory, disableActive = false }) => {
	const { categories, loading } = useCategories();

	if (loading) return null;

	return (
		<div className="flex flex-wrap gap-3 items-center">
			<span className="text-xl w-20 font-bold text-text-origin mr-5">
				Find by category:
			</span>
			{categories.map((cat) => (
				<Button
					key={cat.id}
					to={cat.id === 'g0' ? '/movies' : `/movies?category=${cat.id}`}
					variant="primary"
					active={cat.id === 'g0' ? (!currentCategory && !disableActive) : currentCategory === cat.id}
					className="text-base rounded-4xl flex items-center justify-center"
				>
					{cat.icon && <span className="flex items-center justify-center h-full">{cat.icon}</span>}
					{cat.name}
				</Button>
			))}
		</div>
	);
};
