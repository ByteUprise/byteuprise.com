"use client";

import * as React from "react";
import * as RadixPopover from "@radix-ui/react-popover";

// Re-exporting components for easier import
export const Popover = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;
export const PopoverContent = React.forwardRef<
  React.ElementRef<typeof RadixPopover.Content>,
  React.ComponentPropsWithoutRef<typeof RadixPopover.Content>
>(({ className, ...props }, ref) => (
  <RadixPopover.Content
    ref={ref}
    className={`rounded-md bg-white p-4 shadow-md ${className}`}
    {...props}
  />
));
PopoverContent.displayName = "PopoverContent";
