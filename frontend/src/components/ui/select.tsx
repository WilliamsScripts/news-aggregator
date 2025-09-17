import * as React from "react";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  fullWidth?: boolean;
};

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = "", fullWidth = false, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={`border rounded-none px-3 py-2 bg-background ${
          fullWidth ? "w-full" : ""
        } ${className}`}
        {...props}
      />
    );
  }
);

Select.displayName = "Select";
