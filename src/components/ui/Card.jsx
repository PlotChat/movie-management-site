import { createContext, useContext } from "react";
import { cn } from "../../utils/cn";

const CardContext = createContext(null);
const CardImageWrapperContext = createContext(null);
const CardContentWrapperContext = createContext(null);

export function Card({ children, className = "", isColumn = true, ...props }) {
	return (
		<CardContext.Provider value={{ isColumn }}>
			<div
				className={cn(
					`flex bg-bg-surface border p-4 border-origin-subtle 
					text-white rounded-xl overflow-hidden`,
					isColumn ? "flex-col max-w-lg max-h-150 gap-2" : "flex-row max-w-2xl max-h-60 md:gap-4.5 gap-3",
					className,
				)}
				{...props}
			>
				{children}
			</div>
		</CardContext.Provider>
	);
}

export function CardImageWrapper({ className, children, ...props }) {
	const context = useContext(CardContext);

	if (!context) {
		throw new Error(
			"<CardImageWrapper> must be used within a <Card> component.",
		);
	}

	const { isColumn } = context;

	return (
		<CardImageWrapperContext.Provider value={true}>
			<div
				className={cn(className, "basis-0 min-h-0 min-w-0 overflow-hidden",
					isColumn ? "grow-3" : "grow",
				)}
				{...props}
			>
				{children}
			</div>
		</CardImageWrapperContext.Provider>
	);
}

export function CardImage({ className, ...props }) {
	const context = useContext(CardImageWrapperContext);

	if (!context) {
		throw new Error(
			"<CardImage> must be used within a <CardImageWrapper> component.",
		);
	}
	return (
		<img
			className={cn(`object-cover h-full w-full rounded-lg`, className)}
			{...props}
		></img>
	);
}

export function CardContentWrapper({ className, children, ...props }) {
	const context = useContext(CardContext);

	if (!context) {
		throw new Error(
			"<CardContentWrapper> must be used within a <Card> component.",
		);
	}

	const { isColumn } = context;

	return (
		<CardContentWrapperContext.Provider value={true}>
			<div
				className={cn(
					className,
					"min-h-0 min-w-0 basis-0",
					"py-1 justify-between flex flex-col",
					isColumn ? "grow" : "grow-2",
				)}
				{...props}
			>
				{children}
			</div>
		</CardContentWrapperContext.Provider>
	);
}

export function CardHeader({ children, className = "", ...props }) {
	const context = useContext(CardContentWrapperContext);

	if (!context) {
		throw new Error(
			"<CardHeader> must be used within a <CardContentWrapper> component.",
		);
	}
	return (
		<h1 className={cn(`text-base sm:text-lg md:text-xl font-semibold`, className)} {...props}>
			{children}
		</h1>
	);
}

export function CardBody({ children, className = "", ...props }) {
	const bodyContext = useContext(CardContentWrapperContext);
	const cardContext = useContext(CardContext);
	const { isColumn } = cardContext

	if(!cardContext){
		throw new Error(
			"<CardBody> must be used within a <Card> component.",
		);
	}

	if (!bodyContext) {
		throw new Error(
			"<CardBody> must be used within a <CardContentWrapper> component.",
		);
	}
	return (
		<div className={cn("min-h-0", className)} {...props}>
			<p className={cn("text-xs sm:text-sm md:text-base", isColumn ? "line-clamp-2" : "line-clamp-3")}>{children}</p>
		</div>
	);
}

export function CardFooter({ children, className = "", ...props }) {
	const context = useContext(CardContentWrapperContext);

	if (!context) {
		throw new Error(
			"<CardFooter> must be used within a <CardContentWrapper> component.",
		);
	}
	return (
		<div
			className={cn(
				`text-sm bg-bg-base text-origin-subtle flex items-center`,
				className,
			)}
			{...props}
		>
			{children}
		</div>
	);
}
