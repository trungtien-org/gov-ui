/**
 * @registry name="avatar" type="ui" title="Avatar" description="Accessible institutional user avatar with explicit image dimensions and initials fallback." dependencies=""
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
  sm: "h-7 w-7 text-[11px]",
  md: "h-9 w-9 text-[12px]",
  lg: "h-11 w-11 text-[14px]",
};

const SIZE_PX = {
  sm: 28,
  md: 36,
  lg: 44,
};

export function Avatar({ src, alt, name, size = "md", className, ...props }: AvatarProps) {
  const [imgFailed, setImgFailed] = React.useState(false);

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--gov-border)] bg-[var(--gov-surface-alt)] text-[var(--gov-text)] font-medium select-none",
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {src && !imgFailed ? (
        <img width={SIZE_PX[size]} height={SIZE_PX[size]} src={src} alt={alt ?? name ?? "Avatar"} onError={() => setImgFailed(true)} className="h-full w-full aspect-square object-cover" />
      ) : (
        <span aria-label={alt ?? name}>{getInitials(name)}</span>
      )}
    </span>
  );
}
