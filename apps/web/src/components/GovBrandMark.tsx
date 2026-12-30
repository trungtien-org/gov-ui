import * as React from "react";

export interface GovBrandMarkProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Original geometric civic & academic portico mark for Gov UI.
 * Avoids any national emblem or real-agency insignia while conveying
 * architectural order, clarity, and institutional balance in 1 or 2 tones.
 */
export function GovBrandMark({ size = 26, className, ...props }: GovBrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Pediment roofline */}
      <path
        d="M4 10.5L16 4.25L28 10.5V12H4V10.5Z"
        fill="currentColor"
      />
      {/* Subtle architectural architrave keystone */}
      <rect x="13" y="13.25" width="6" height="1.5" fill="var(--gov-primary)" />
      {/* Three proportional columns */}
      <rect x="7" y="15.75" width="3" height="8.75" fill="currentColor" />
      <rect x="14.5" y="15.75" width="3" height="8.75" fill="currentColor" />
      <rect x="22" y="15.75" width="3" height="8.75" fill="currentColor" />
      {/* Stepped foundation plinth */}
      <rect x="4" y="25.5" width="24" height="2.25" fill="var(--gov-primary)" />
    </svg>
  );
}
