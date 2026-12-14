import type { SVGProps } from "react";

const FastAPI = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10.5" fill="#009688" />
    <path
      d="M12.9 5.5 7.4 13h4.2l-.9 5.5 5.9-7.5h-4.3l.6-5.5Z"
      fill="#ffffff"
    />
  </svg>
);

export { FastAPI };
