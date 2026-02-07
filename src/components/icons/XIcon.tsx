import { SVGProps } from 'react';

interface XIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export default function XIcon({ size = 24, ...props }: XIconProps) {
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
      <path d="M4 4l6.5 8L4 20" />
      <path d="M20 4l-6.5 8L20 20" />
      <path d="M4 4h4l8 16h4" />
    </svg>
  );
}
