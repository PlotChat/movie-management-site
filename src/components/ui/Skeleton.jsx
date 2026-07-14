import { cn } from "../../utils/cn";

// This component acts as a placeholder when fetching data
export default function Skeleton({ className = '', ...props }) {
  return (
    <div 
      className={cn(`animate-pulse bg-border rounded-md`, className)} 
      {...props}
    />
  );
}