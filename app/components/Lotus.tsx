export default function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="76"
      height="44"
      viewBox="0 0 76 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-wine ${className}`.trim()}
    >
      <path d="M38 41C28 32 28 15 38 3C48 15 48 32 38 41C26 40 17 30 18 12C24 14 29 18 31 23M38 41C50 40 59 30 58 12C52 14 47 18 45 23M38 41C22 43 9 37 3 24C9 22 15 23 19 26M38 41C54 43 67 37 73 24C67 22 61 23 57 26" />
    </svg>
  );
}
