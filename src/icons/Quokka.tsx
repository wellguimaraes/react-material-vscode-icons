import * as React from "react";

export function Quokka(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Quokka"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
    >
      <path
        fill="#ff6d00"
        d="M8 2v6H2v6h12V2z"
        paintOrder="fill markers stroke"
      />
    </svg>
  )
}
