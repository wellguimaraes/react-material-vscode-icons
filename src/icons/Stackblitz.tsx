import * as React from "react";

export function Stackblitz(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Stackblitz"
      xmlns="http://www.w3.org/2000/svg"
      xmlSpace="preserve"
      viewBox="0 0 16 16"
    >
      <path fill="#2196f3" d="m5 15 8-8H9l2-6-8 8h4z" />
    </svg>
  )
}
