import { useId } from "react";

export default function SphereLabel({ children }) {
  const id = useId();
  return <svg className="r51-ring-label" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <defs><path id={id} d="M 11,50 A 39,39 0 1,1 89,50" /></defs>
    <text fill="currentColor" fontSize="10" fontWeight="700" letterSpacing="0.65"><textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{children}</textPath></text>
  </svg>;
}
