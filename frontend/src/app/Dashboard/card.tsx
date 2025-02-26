import * as React from "react";





interface CardProps {
    className?: string;  // Accept className as optional prop
    children: React.ReactNode;
  }


interface CardContentProps {
    className?: string;  // Accept className as optional prop
    children: React.ReactNode;
  }
  

  export function Card({ className, children }: CardProps) {
    return (
      <div className={`bg-custom-gradient-2 hover:bg-custom-gradient text-white py-2 px-4 rounded ${className}`}>
        {children}
      </div>
    );
  }

  
  export function CardContent({ className, children }: CardContentProps) {
    return <div className={className}>{children}</div>;
  }type MyComponentProps = {
  children: React.ReactNode;
  variant: string; // Ensure this is defined
  className?: string;
};

const MyComponent: React.FC<MyComponentProps> = ({ children, variant, className }) => {
  return <div className={`${className} ${variant}`}>{children}</div>;
};
