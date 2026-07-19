import { cn } from "../../utils/cn";

const statusStyles = {
	success: "border-success border-2 text-success",
	warning: "border-warning border-2 text-warning",
	danger: "border-error border-2 text-error",
};

export default function Badge({
	variant = "active",
	className,
	children,
	...props
}) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-xl px-2.5 py-1 text-xs font-medium",
				statusStyles[variant],
				className,
			)}
			{...props}
		>
			{children}
		</span>
	);
}
