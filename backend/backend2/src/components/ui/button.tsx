// src/components/ui/button.tsx
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

// Define the ButtonProps interface with a variant prop
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost"; // Add more variants as needed
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", children, ...props }, ref) => {
    return (
      <button
        className={cn(
          "px-4 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          variant === "default" && "bg-blue-600 text-white hover:bg-blue-700", // Default variant
          variant === "outline" && "border border-zinc-700 bg-transparent text-white hover:bg-zinc-800", // Outline variant
          variant === "ghost" && "bg-transparent text-white hover:bg-zinc-800", // Ghost variant
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };