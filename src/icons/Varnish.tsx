import * as React from "react";

export function Varnish(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Varnish"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
    >
      <g fill="#0288d1" strokeWidth="0">
        <circle cx="2.5" cy="6.5" r="1.5" />
        <circle cx="11" cy="5" r="4" />
        <circle cx="6.5" cy="12.5" r="2.5" />
      </g>
    </svg>
  )
}
