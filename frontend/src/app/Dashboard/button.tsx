import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

// Define button variants with class-variance-authority (cva)
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-purple-500 text-white hover:bg-purple-600",
        outline: "border border-gray-600 text-purple-400 hover:bg-gray-800",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// Define ButtonProps, making sure 'variant' is included in the type
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> { // Includes variant type
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild = false, ...props }, ref) => {
    // Render as child if asChild is true, otherwise render a standard button
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant }), className)} // Apply variant class
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button"; // Set display name for easier debugging

export { Button, buttonVariants };