type IconProps = {
  className?: string
}

export function XIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12.19c0 5.17 3.35 9.55 8 11.1.58.11.79-.26.79-.57v-2c-3.26.72-3.95-1.57-3.95-1.57-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.22 1.8 1.22 1.05 1.81 2.75 1.29 3.42.98.11-.77.41-1.29.75-1.59-2.6-.3-5.34-1.31-5.34-5.83 0-1.29.46-2.34 1.22-3.16-.12-.3-.53-1.52.12-3.16 0 0 .99-.32 3.25 1.21a11.2 11.2 0 0 1 5.92 0c2.26-1.53 3.25-1.21 3.25-1.21.65 1.64.24 2.86.12 3.16.76.82 1.22 1.87 1.22 3.16 0 4.53-2.75 5.53-5.36 5.82.42.37.8 1.1.8 2.22v3.29c0 .31.21.69.8.57 4.65-1.55 8-5.93 8-11.1C23.5 5.73 18.27.5 12 .5z" />
    </svg>
  )
}
