import * as React from "react";

export function Abap(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Abap"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path fill="#0288d1" d="M2 10v12h14l14-12" />
    </svg>
  );
}
