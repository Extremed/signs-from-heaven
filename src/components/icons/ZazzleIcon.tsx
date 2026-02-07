import { SVGProps } from 'react';

interface ZazzleIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export default function ZazzleIcon({ size = 24, ...props }: ZazzleIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M6 6h12" />
      <path d="M18 6L6 18" />
      <path d="M6 18h12" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
