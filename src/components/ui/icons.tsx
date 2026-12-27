/* Brand marks. lucide-react v1 removed brand icons, so these are inlined.
   All inherit `currentColor` and size from the className. */

type IconProps = { className?: string };

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.42-3.88-1.42-.53-1.35-1.3-1.71-1.3-1.71-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.2-3.1-.13-.29-.53-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.5 3.17-1.18 3.17-1.18.64 1.6.24 2.76.12 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.22 8.98h4.55V24H.22V8.98Zm7.53 0h4.36v2.05h.06a4.78 4.78 0 0 1 4.3-2.36c4.6 0 5.45 3.03 5.45 6.96V24h-4.55v-7.46c0-1.78-.03-4.07-2.48-4.07-2.49 0-2.87 1.94-2.87 3.94V24H7.75V8.98Z" />
    </svg>
  );
}

export function MediumIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <ellipse cx="6.77" cy="12" rx="6.77" ry="6.82" />
      <ellipse cx="17.57" cy="12" rx="3.39" ry="6.42" />
      <ellipse cx="22.81" cy="12" rx="1.19" ry="5.75" />
    </svg>
  );
}

export function LeetCodeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M13.48 0a1.37 1.37 0 0 0-.98.42L7.2 5.82 2.62 10.5a5.6 5.6 0 0 0 0 7.88l4.6 4.6a5.6 5.6 0 0 0 7.9 0l2.68-2.72a1.37 1.37 0 0 0-1.95-1.92l-2.68 2.72a2.87 2.87 0 0 1-4.04 0l-4.6-4.6a2.87 2.87 0 0 1 0-4.03l4.6-4.7 5.3-5.4A1.37 1.37 0 0 0 13.48 0Z" />
      <path d="M20.4 11.6H10.1a1.37 1.37 0 1 0 0 2.74h10.3a1.37 1.37 0 0 0 0-2.74Z" />
    </svg>
  );
}
