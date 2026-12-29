/**
 * @registry name="icon-button" type="ui" title="Icon Button" description="Accessible square icon-only button requiring an aria-label for institutional toolbars." dependencies="class-variance-authority"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { buttonVariants, type ButtonProps } from "./button";

export interface IconButtonProps extends Omit<ButtonProps, "size"> {
  "aria-label": string;
  size?: "sm" | "md" | "lg";
}

const SIZE_MAP = {
  sm: "h-8 w-8 p-0",
  md: "h-10 w-10 p-0",
  lg: "h-11 w-11 p-0",
};

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = "outline", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant }), SIZE_MAP[size], className)}
      {...props}
    />
  ),
);
IconButton.displayName = "IconButton";
