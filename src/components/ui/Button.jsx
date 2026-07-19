import { forwardRef } from "react";
import { cn } from "../../utils/cn";

const Button = forwardRef(
	(
		{
			children,
			type = "button",
			variant = "primary",
			active = false,
			className = "",
			...props
		},
		ref,
	) => {
		const baseStyles = `
			inline-flex cursor-pointer items-center justify-center 
			font-medium transition-colors outline-none focus-visible:ring-2
			focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none
			text-nowrap
		`;

		const variants = {
			primary: `bg-origin px-4 py-2 text-text-origin hover:border-white border-origin-subtle border-2 rounded-xl`,
			underlink: `bg-origin py-2 px-1.5 text-text-origin border-b-2 border-b-transparent transition duration-200 ${active ? "border-b-white" : "hover:border-b-white"}`,
			circle: 'bg-origin text-text-origin rounded-full aspect-square hover:border-white border',
			none: "bg-origin text-text-origin",
		};

		return (
			<button
				ref={ref}
				type={type}
				className={cn(`${baseStyles} ${variants[variant]}`, className)}
				{...props}
			>
				{children}
			</button>
		);
	},
);

Button.displayName = "Button";

export default Button;
