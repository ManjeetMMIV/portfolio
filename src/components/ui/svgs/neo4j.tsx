import type { SVGProps } from "react";

const Neo4j = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke="#018BFF" strokeWidth="1.6" />
    <circle cx="8" cy="10" r="2.2" fill="#018BFF" />
    <circle cx="16" cy="9" r="2" fill="#47A248" />
    <circle cx="12" cy="16" r="2.2" fill="#F59E0B" />
    <path d="M9.8 11.2 11 14.3M14.3 10.5l-1.3 3.7M10.1 9.6l3.9-.4" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

export { Neo4j };
