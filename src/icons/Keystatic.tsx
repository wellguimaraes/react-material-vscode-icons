import * as React from "react";

export function Keystatic(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Keystatic"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <defs>
        <linearGradient
          id="a"
          x1="385.222"
          x2="405.918"
          y1="482.514"
          y2="477.914"
          gradientTransform="matrix(.75 0 0 .75 -284.775 -343.25)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#78909c" stopOpacity=".2" />
          <stop offset="1" stopColor="#78909c" />
        </linearGradient>
      </defs>
      <path
        fill="#78909c"
        d="m17.714 9-3.428 14-1.715 7L28 14ZM4 18 19.429 2l-1.715 7Z"
      />
      <path fill="url(#a)" d="M17.714 9 4 18l10.286 5Z" />
    </svg>
  )
}
