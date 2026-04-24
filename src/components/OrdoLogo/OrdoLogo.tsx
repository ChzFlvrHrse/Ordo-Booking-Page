import { useRef } from "react";

let counter = 0;

export default function OrdoLogo({ size = 28 }: { size?: number }) {
  const id = useRef(`ordo-${++counter}`).current;
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60a5fa" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <rect x="2" y="5" width="24" height="21" rx="4" stroke={`url(#${id})`} strokeWidth="1.6" />
      <rect x="8" y="2" width="2.2" height="6" rx="1.1" fill={`url(#${id})`} />
      <rect x="18" y="2" width="2.2" height="6" rx="1.1" fill={`url(#${id})`} />
      <rect x="6" y="12.5" width="4" height="4" rx="1.1" fill={`url(#${id})`} fillOpacity="0.3" />
      <rect x="12" y="12.5" width="4" height="4" rx="1.1" fill={`url(#${id})`} />
      <rect x="18" y="12.5" width="4" height="4" rx="1.1" fill={`url(#${id})`} fillOpacity="0.3" />
      <rect x="6" y="18.5" width="4" height="4" rx="1.1" fill={`url(#${id})`} fillOpacity="0.3" />
    </svg>
  );
}
