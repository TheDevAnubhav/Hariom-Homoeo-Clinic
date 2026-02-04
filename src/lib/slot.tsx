// Since we cannot install @radix-ui/react-slot directly yet
// We'll create a simple implementation

import * as React from "react";

interface SlotProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export const Slot = React.forwardRef<HTMLElement, SlotProps>(
  ({ children, ...props }, ref) => {
    if (React.isValidElement(children)) {
      return React.cloneElement(children, {
        ...props,
        ...children.props,
        ref,
      } as React.HTMLAttributes<HTMLElement>);
    }
    return <>{children}</>;
  }
);

Slot.displayName = "Slot";
