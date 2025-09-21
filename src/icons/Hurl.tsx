import * as React from "react";

export function Hurl(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Hurl"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
    >
      <path fill="#ec407a" d="M11 2v2H2v2h9v2l4-3zM5 8l-4 3 4 3v-2h9v-2H5z" />
    </svg>
  )
}
