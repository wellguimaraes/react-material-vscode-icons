import * as React from "react";

export function Adonis(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Adonis"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 180 180"
    >
      <path
        fill="#7c4dff"
        d="m79.579 25.741-66.481 115.15h63.305l11.218-19.433H47.613L79.804 65.7l20.005 34.649 11.423-19.783zm42.118 50.221-45.203 78.297h90.408z"
        paintOrder="fill markers stroke"
      />
    </svg>
  )
}
