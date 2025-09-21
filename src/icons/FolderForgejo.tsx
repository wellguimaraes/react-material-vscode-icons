import * as React from "react";

export function FolderForgejo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@FolderForgejo"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path
        fill="#757575"
        d="m13.844 7.536-1.288-1.072A2 2 0 0 0 11.276 6H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2H15.124a2 2 0 0 1-1.28-.464"
      />
      <g fill="none" transform="translate(14.53 10.455)scale(.08531)">
        <path
          stroke="#ff6d00"
          strokeWidth="25"
          d="M58 168V70a50 50 0 0 1 50-50h20"
        />
        <path
          stroke="#d50000"
          strokeWidth="25"
          d="M58 168v-30a50 50 0 0 1 50-50h20"
        />
        <circle cx="142" cy="20" r="18" stroke="#ff6d00" strokeWidth="15" />
        <circle cx="142" cy="88" r="18" stroke="#d50000" strokeWidth="15" />
        <circle cx="58" cy="180" r="18" stroke="#d50000" strokeWidth="15" />
      </g>
    </svg>
  )
}
