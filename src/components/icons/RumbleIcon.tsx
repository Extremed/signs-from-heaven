import { SVGProps } from 'react';

interface RumbleIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export default function RumbleIcon({ size = 24, ...props }: RumbleIconProps) {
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
      <path d="M12 3C9 3 7 5.5 7 8c0 2 1 3.5 2 4.5-1 1-2 2.5-2 4.5 0 2.5 2 4 5 4s5-1.5 5-4c0-2-1-3.5-2-4.5 1-1 2-2.5 2-4.5 0-2.5-2-5-5-5z" />
      <path d="M12 7v4" />
      <path d="M10 9h4" />
      <path d="M12 15v2" />
    </svg>
  );
}
