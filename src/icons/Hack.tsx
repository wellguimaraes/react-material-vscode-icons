import * as React from "react";

export function Hack(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Hack"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path fill="#607d8b" d="m14 9-8 8V9l8-8zm12 12L16 31v-8l10-10z" />
      <path fill="#ffa000" d="m6 20 8-8v8" />
      <path fill="#607d8b" d="m6 30 8-8H6" />
      <path fill="#eceff1" d="m16 20 10-10H16" />
    </svg>
  )
}
