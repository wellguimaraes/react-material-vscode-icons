import * as React from "react";

export function Wallaby(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Wallaby"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path fill="#4caf50" d="M16 2v14H2v14h28V2z" />
    </svg>
  )
}
