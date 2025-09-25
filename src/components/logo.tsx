import type { FC, SVGProps } from 'react';

const Logo: FC<SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12.22 2h-4.44l-3 9-6 0 6 0 3-9z" />
      <path d="M22 13h-4.44l-3-9-6 0 6 0 3 9z" />
      <path d="M12.22 22h-4.44l-3-9-6 0 6 0 3 9z" />
    </svg>
  );
};

export default Logo;
