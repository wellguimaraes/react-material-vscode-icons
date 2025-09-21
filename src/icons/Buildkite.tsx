import * as React from "react";

export function Buildkite(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      {...props}
      className="@Buildkite"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
    >
      <path fill="#00e676" d="m12 22-8-4V8l8 4zm8-14v10h4l4-4" />
      <path fill="#00c853" d="m12 22 8-4V8l-8 4zm8 6 8-4V14l-8 4z" />
    </svg>
  )
}
