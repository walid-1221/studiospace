export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      role="img"
    >
      <rect width="64" height="64" rx="16" fill="#a4e80c" />
      <path
        d="M18 46C18 30.5 30.5 18 46 18c0 15.5-12.5 28-28 28Z"
        fill="#0d1321"
      />
      <path
        d="M18 46 40 24"
        stroke="#a4e80c"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
