interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="31 31 138 138" className={className} aria-hidden="true">
      <path
        d="M62.53 58.39 A56 56 0 0 1 137.47 58.39"
        fill="none"
        stroke="var(--color-ride)"
        strokeWidth={26}
      />
      <path
        d="M58.39 137.47 A56 56 0 0 1 58.39 62.53"
        fill="none"
        stroke="var(--color-food)"
        strokeWidth={26}
      />
      <path
        d="M137.47 141.61 A56 56 0 0 1 62.53 141.61"
        fill="none"
        stroke="var(--color-services)"
        strokeWidth={26}
      />
      <circle cx={156} cy={100} r={13} fill="var(--color-accent)" />
    </svg>
  );
}
