import * as React from "react";

export function Modernizr(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Modernizr"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path
        fill="#e91e63"
        d="M10 10v4H6v4H2v4h12V10zm8 0v12h12a12 12 0 0 0-12-12"
      />
    </svg>
  )
}
