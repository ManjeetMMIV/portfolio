import type { SVGProps } from "react";

const HuggingFace = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" fill="#FFD21E" />
    <circle cx="9" cy="10.2" r="1.2" fill="#1F2937" />
    <circle cx="15" cy="10.2" r="1.2" fill="#1F2937" />
    <path d="M8.5 14.2c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3" stroke="#1F2937" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export { HuggingFace };
