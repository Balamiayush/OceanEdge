import type { SVGProps } from 'react';

export function InfinityIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="11"
      viewBox="0 0 24 11"
      fill="none"
      {...props}
    >
      <path
        d="M12 5.5L15.295 8.85876C17.1149 10.7137 20.0653 10.7137 21.8851 8.85876C23.7049 7.00377 23.7049 3.99623 21.8851 2.14124C20.0653 0.286253 17.1149 0.286253 15.295 2.14124L12 5.5ZM12 5.5L8.70495 2.14124C6.88515 0.286253 3.93466 0.286252 2.11485 2.14124C0.295049 3.99623 0.295049 7.00377 2.11485 8.85876C3.93466 10.7137 6.88515 10.7137 8.70495 8.85876L12 5.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
