interface BotanicalAccentProps {
  className?: string;
}

export function BotanicalAccent({ className = '' }: BotanicalAccentProps) {
  return (
    <svg
      className={`botanical-svg ${className}`.trim()}
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M36 244C54 184 96 122 178 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M84 166C54 156 36 132 42 104C68 106 90 128 84 166Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M112 124C144 128 172 110 182 82C152 74 124 92 112 124Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M138 80C114 68 104 44 114 18C138 24 152 48 138 80Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M66 204C98 208 124 192 134 168C104 160 78 176 66 204Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="182" cy="22" r="3" fill="currentColor" opacity="0.55" />
    </svg>
  );
}
