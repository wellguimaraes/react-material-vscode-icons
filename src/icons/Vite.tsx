import * as React from "react";

export function Vite(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Vite"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path fill="#ffab00" d="M10 2v16h4v12l9-16h-6l5-12Z" />
    </svg>
  )
}
