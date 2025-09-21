import * as React from "react";

export function Processing(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Processing"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 32 32"
    >
      <path stroke="#536dfe" strokeWidth="8" d="M10 26c16 0 16-20 0-20" />
    </svg>
  )
}
