import type { SVGProps } from "react";

const CPlusPlus = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Z"
      fill="#00599C"
    />
    <path
      d="M12 6.5a5.5 5.5 0 1 0 4.76 8.25l-2.16-1.25a3 3 0 1 1 0-3l2.16-1.25A5.5 5.5 0 0 0 12 6.5Z"
      fill="#ffffff"
    />
    <path
      d="M15.2 11.4h.9v-.9h.8v.9h.9v.8h-.9v.9h-.8v-.9h-.9v-.8Zm3.2 0h.9v-.9h.8v.9h.9v.8h-.9v.9h-.8v-.9h-.9v-.8Z"
      fill="#ffffff"
    />
  </svg>
);

export { CPlusPlus };
