// LOGOTIPO: una huella dibujada con SVG (4 deditos + almohadilla) y el nombre RescataMeow.
export default function Logo({ size = 40 }) {
  return (
    <span className="d-inline-flex align-items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="31" fill="#f2a33a" />
        {/* Los 4 deditos */}
        <ellipse cx="16" cy="27" rx="5" ry="7" fill="#3b2418" transform="rotate(-20 16 27)" />
        <ellipse cx="26" cy="16" rx="5" ry="7.5" fill="#3b2418" transform="rotate(-6 26 16)" />
        <ellipse cx="38" cy="16" rx="5" ry="7.5" fill="#3b2418" transform="rotate(6 38 16)" />
        <ellipse cx="48" cy="27" rx="5" ry="7" fill="#3b2418" transform="rotate(20 48 27)" />
        {/* La almohadilla grande */}
        <path d="M32 31c-9 0-16 8-16 14 0 5 4 8 9 8 3 0 5-1 7-1s4 1 7 1c5 0 9-3 9-8 0-6-7-14-16-14z" fill="#3b2418" />
      </svg>
      <span className="brand-text">Rescata<span>Meow</span></span>
    </span>
  );
}
