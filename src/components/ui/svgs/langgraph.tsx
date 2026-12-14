import type { SVGProps } from "react";

const LangGraph = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="6" cy="12" r="2.6" fill="#6366F1" />
    <circle cx="17.5" cy="6.5" r="2.6" fill="#10B981" />
    <circle cx="17.5" cy="17.5" r="2.6" fill="#F59E0B" />
    <path
      d="M8.3 10.9 15.2 7.6M8.3 13.1l6.9 3.3M17.5 9.1v5.8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export { LangGraph };
