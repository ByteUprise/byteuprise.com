import * as React from "react";
import { cn } from "@/lib/utils"; // Ensure this utility is imported for class merging

// Define the props for the Label component
interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  // You can add custom props here if needed
}

// Label Component
const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
          className
        )}
        {...props}
      >
        {children}
      </label>
    );
  }
);

// Set a display name for the component (useful for debugging)
Label.displayName = "Label";

export { Label };