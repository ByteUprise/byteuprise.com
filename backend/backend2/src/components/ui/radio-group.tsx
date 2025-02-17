import * as React from "react";

// Define the props for RadioGroup
interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  onValueChange: (value: string) => void;
}

// Define the props for RadioGroupItem
interface RadioGroupItemProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  checked?: boolean;
  onChange?: () => void;
}

// RadioGroup Component
const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ value, onValueChange, className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={className} {...props}>
        {React.Children.map(children, (child) => {
          // Check if the child is a valid element
          if (React.isValidElement<RadioGroupItemProps>(child)) {
            // Clone the child element and add the checked and onChange props
            return React.cloneElement(child, {
              checked: value === child.props.value,
              onChange: () => onValueChange(child.props.value),
            });
          }
          return child;
        })}
      </div>
    );
  }
);

// RadioGroupItem Component
const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(
  ({ value, checked, onChange, className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type="radio"
        value={value}
        checked={checked}
        onChange={onChange}
        className={className}
        {...props}
      />
    );
  }
);

export { RadioGroup, RadioGroupItem };