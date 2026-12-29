/**
 * @registry name="avatar" type="ui" title="Avatar" description="Accessible institutional user avatar with initials fallback for faculty, officials, and students." dependencies=""
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: "sm" | "md" | "lg";
}

function getInitials(name?: string) {
  if (!name) return "VN";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const SIZE_CLASSES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

export function Avatar({ src, alt, name, size = "md", className, ...props }: AvatarProps) {
  const [imgFailed, setImgFailed] = React.useState(false);

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--gov-border-strong)] bg-[var(--gov-primary-soft)] text-[var(--gov-primary)] font-bold select-none",
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {src && !imgFailed ? (
        <img
          src={src}
          alt={alt ?? name ?? "Avatar"}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-label={alt ?? name}>{getInitials(name)}</span>
      )}
    </span>
  );
}
