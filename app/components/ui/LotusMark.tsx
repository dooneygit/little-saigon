/**
 * The one cultural flourish on the site: a single-stroke lotus, drawn as
 * line art. Used sparingly as a section divider and in the wordmark lockup.
 */
export default function LotusMark({
  className = "",
  strokeWidth = 1.1,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 48 28"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M24 26.5C18 18.5 18 10 24 2c6 8 6 16.5 0 24.5Z" />
        <path d="M24 26.5C14 22.5 8 16.5 5 8.5c9 1 16 8 19 18Z" />
        <path d="M24 26.5c10-4 16-10 19-18-9 1-16 8-19 18Z" />
      </g>
    </svg>
  );
}
