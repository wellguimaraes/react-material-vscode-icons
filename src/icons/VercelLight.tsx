import * as React from "react";

export function VercelLight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@VercelLight"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path fill="#455a64" d="m16 6 12 20H4Z" />
    </svg>
  )
}
