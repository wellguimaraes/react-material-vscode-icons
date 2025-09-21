import * as React from "react";

export function CursorLight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@CursorLight"
      xmlns="http://www.w3.org/2000/svg"
      xmlSpace="preserve"
      viewBox="0 0 32 32"
    >
      <path
        fill="#424242"
        fillRule="evenodd"
        d="m16 30 12-20v14zM4 10l12-8 12 8zm0 0 12 6v14L4 24z"
      />
    </svg>
  )
}
