export function Pennant() {
  return (
    <svg className="pennant" viewBox="0 0 128 68" aria-hidden="true">
      <defs>
        <pattern id="tartan" width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#bc2637"/>
          <path d="M5 0V16M0 5H16" stroke="#241d26" strokeWidth="6" opacity=".38"/>
          <path d="M12 0V16M0 12H16" stroke="#ffdb92" opacity=".4"/>
        </pattern>
      </defs>
      <path fill="#c7343d" d="M19 12 1 7l4 6-4 5 18 2zm0 36L1 50l4 5-4 6 18-5z"/>
      <path d="M16 3 125 34 16 65Z" fill="url(#tartan)" stroke="#f6deba" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M18 4V64" stroke="#fff0cf" strokeWidth="5"/>
      <g fill="none" stroke="#fff5df" strokeWidth="3.7" strokeLinejoin="round">
        <path d="M40 27a7 7 0 0 0-13 3v8a7 7 0 0 0 13 3M46 44V24l7 13 7-13v20M66 26v11a6 6 0 0 0 12 0V26"/>
      </g>
    </svg>
  );
}
