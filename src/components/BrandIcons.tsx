/**
 * App-style icons for each project and style sample: a lit rounded tile with
 * a drawn glyph that says what the brand does.
 */

type IconDef = { bg: string; glyph: React.ReactNode; light?: boolean };

const rhombus = (cy: number) => `M24 ${cy - 6.5} 37 ${cy} 24 ${cy + 6.5} 11 ${cy}Z`;

const defs: Record<string, IconDef> = {
  devtool: {
    bg: "linear-gradient(160deg,#2c313b 0%,#0b0d10 72%)",
    glyph: (
      <>
        <path d={rhombus(29)} fill="#7cf2c5" />
        <path d={rhombus(23.5)} fill="#fff" opacity=".45" />
        <path d={rhombus(18)} fill="#fff" />
      </>
    ),
  },
  calm: {
    bg: "linear-gradient(160deg,#a596ff 0%,#6a58ec 80%)",
    glyph: (
      <>
        <rect x="12.5" y="14" width="23" height="22" rx="5" fill="#fff" />
        <path d="M12.5 21h23" stroke="#e2dcff" strokeWidth="1.6" />
        <rect x="17.5" y="11" width="2.6" height="6.5" rx="1.3" fill="#fff" stroke="#6a58ec" strokeWidth="1" />
        <rect x="27.9" y="11" width="2.6" height="6.5" rx="1.3" fill="#fff" stroke="#6a58ec" strokeWidth="1" />
        <path d="m19 28.3 3.3 3.2 6.6-6.8" fill="none" stroke="#6a58ec" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  loud: {
    bg: "linear-gradient(160deg,#ffec70 0%,#ffc700 85%)",
    light: true,
    glyph: (
      <>
        <path d="M12 23.5c0-6.6 5.4-10.5 12-10.5s12 3.9 12 10.5Z" fill="#e8902f" />
        <ellipse cx="19" cy="17.5" rx="1.1" ry=".7" fill="#fff3d6" />
        <ellipse cx="25" cy="16" rx="1.1" ry=".7" fill="#fff3d6" />
        <ellipse cx="29.5" cy="19" rx="1.1" ry=".7" fill="#fff3d6" />
        <path
          d="M11 25.2c1.6 0 1.6 1.6 3.2 1.6s1.6-1.6 3.2-1.6 1.6 1.6 3.2 1.6 1.6-1.6 3.2-1.6 1.6 1.6 3.2 1.6 1.6-1.6 3.2-1.6 1.6 1.6 3.2 1.6 1.6-1.6 3.2-1.6"
          fill="none"
          stroke="#4caf3a"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="12" y="28" width="24" height="4.6" rx="2.3" fill="#5a2a12" />
        <path d="M12 34h24v1a3.5 3.5 0 0 1-3.5 3.5h-17A3.5 3.5 0 0 1 12 35Z" fill="#e8902f" />
      </>
    ),
  },
  glass: {
    bg: "radial-gradient(circle at 78% 82%,rgb(255 180 138/0.85),transparent 48%),linear-gradient(160deg,#1f7480 0%,#0b2f36 85%)",
    glyph: (
      <>
        <path d="M15.5 21.5V35h17V21.5" fill="rgb(255 255 255/0.22)" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M11 23.5 24 12.5l13 11" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="21.4" y="27" width="5.2" height="8" rx="1.6" fill="#fff" />
      </>
    ),
  },
  lookbook: {
    bg: "linear-gradient(160deg,#f8f5f0 0%,#e2d9cc 90%)",
    light: true,
    glyph: (
      <>
        <path d="M24 18.5v-1.4a2.7 2.7 0 1 0-2.7-2.7" fill="none" stroke="#1c1c1c" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M24 18.5 11.6 29a1.7 1.7 0 0 0 1.1 3h22.6a1.7 1.7 0 0 0 1.1-3Z"
          fill="none"
          stroke="#1c1c1c"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="17" y="32" width="14" height="5" rx="1" fill="#b9a48f" />
      </>
    ),
  },
  apothecary: {
    bg: "linear-gradient(160deg,#f3ecdb 0%,#d6c8a6 90%)",
    light: true,
    glyph: (
      <>
        <path d="M13 35c6.5-3.5 12.5-9.5 18-21" fill="none" stroke="#4b5a2a" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="19.5" cy="27.5" rx="5.2" ry="2.3" transform="rotate(-40 19.5 27.5)" fill="#6f8340" />
        <ellipse cx="27.5" cy="19.5" rx="5.2" ry="2.3" transform="rotate(-70 27.5 19.5)" fill="#4b5a2a" />
        <ellipse cx="25" cy="27" rx="4.6" ry="2" transform="rotate(10 25 27)" fill="#6f8340" />
        <circle cx="31.5" cy="29.5" r="3.4" fill="#b5643c" />
        <circle cx="30.4" cy="28.4" r=".9" fill="#f6f0e2" opacity=".7" />
      </>
    ),
  },
  erp: {
    bg: "linear-gradient(160deg,#30425f 0%,#121a29 85%)",
    glyph: (
      <>
        <rect x="13.5" y="26" width="5.5" height="10" rx="1.6" fill="#fff" opacity=".5" />
        <rect x="21.3" y="20" width="5.5" height="16" rx="1.6" fill="#fff" opacity=".8" />
        <rect x="29" y="13" width="5.5" height="23" rx="1.6" fill="#5b8cff" />
      </>
    ),
  },
  odoo: {
    bg: "linear-gradient(160deg,#a0718f 0%,#5a3a52 85%)",
    glyph: (
      <>
        <rect x="13.5" y="13.5" width="9" height="9" rx="2.8" fill="#fff" />
        <rect x="25.5" y="13.5" width="9" height="9" rx="2.8" fill="#fff" opacity=".6" />
        <rect x="13.5" y="25.5" width="9" height="9" rx="2.8" fill="#fff" opacity=".6" />
        <rect x="25.5" y="25.5" width="9" height="9" rx="2.8" fill="#ffd36b" />
      </>
    ),
  },
  shop: {
    bg: "linear-gradient(160deg,#ff9364 0%,#ec5114 85%)",
    glyph: (
      <>
        <path d="M14 19.5h20l-1.6 15a2.6 2.6 0 0 1-2.6 2.4H18.2a2.6 2.6 0 0 1-2.6-2.4Z" fill="#fff" />
        <path d="M19.5 23v-5a4.5 4.5 0 0 1 9 0v5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="19.5" cy="23.4" r="1.4" fill="#ec5114" />
        <circle cx="28.5" cy="23.4" r="1.4" fill="#ec5114" />
      </>
    ),
  },
  mobile: {
    bg: "linear-gradient(160deg,#2fc48d 0%,#0b7a52 85%)",
    glyph: (
      <>
        <rect x="16" y="10" width="16" height="28" rx="4" fill="#fff" />
        <rect x="18.2" y="14" width="11.6" height="18.5" rx="1.6" fill="#0f9d6b" opacity=".25" />
        <path d="M24 17.5c-2.3 0-4 1.7-4 3.9 0 2.9 4 6.6 4 6.6s4-3.7 4-6.6c0-2.2-1.7-3.9-4-3.9Z" fill="#0f9d6b" />
        <circle cx="24" cy="21.4" r="1.4" fill="#fff" />
        <rect x="21.5" y="34.5" width="5" height="1.4" rx=".7" fill="#0f9d6b" opacity=".5" />
      </>
    ),
  },
  fmsystem: {
    bg: "linear-gradient(160deg,#1c2a44 0%,#080e1a 85%)",
    glyph: (
      <>
        <path d="M14 19.5c0-3.2 4.5-5.5 10-5.5s10 2.3 10 5.5" fill="#d4b06a" />
        <path d="M11 20.5c3 1.6 7.6 2.5 13 2.5s10-.9 13-2.5" stroke="#d4b06a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M20 37 28 26.5M28 37 20 26.5" stroke="#f3e3bd" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="31.7" r="1.2" fill="#080e1a" stroke="#f3e3bd" strokeWidth="1" />
      </>
    ),
  },
  roma: {
    bg: "linear-gradient(160deg,#1d2c3a 0%,#101a24 85%)",
    glyph: (
      <>
        <rect x="12.5" y="12.5" width="23" height="23" rx="1.5" fill="none" stroke="#b8996b" strokeWidth="2" />
        <path d="M18 34V15h7.2a4.6 4.6 0 0 1 0 9.2H18M24.5 24.2 31 34" fill="none" stroke="#d8c29b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  barber: {
    bg: "linear-gradient(160deg,#34322e 0%,#0f0f0e 85%)",
    glyph: (
      <>
        <path d="M19.8 28.2 30.5 12.5M28.2 28.2 17.5 12.5" stroke="#d6b479" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="17.5" cy="31.5" r="3.7" fill="none" stroke="#d6b479" strokeWidth="2.3" />
        <circle cx="30.5" cy="31.5" r="3.7" fill="none" stroke="#d6b479" strokeWidth="2.3" />
        <circle cx="24" cy="22" r="1.4" fill="#0f0f0e" stroke="#d6b479" strokeWidth="1.2" />
      </>
    ),
  },
};

export function BrandIcon({ id, size = "md" }: { id: string; size?: "md" | "lg" }) {
  const d = defs[id];
  if (!d) return null;
  return (
    <span
      aria-hidden="true"
      className={`relative block shrink-0 overflow-hidden ${
        size === "lg" ? "size-14 rounded-[16px]" : "size-12 rounded-[14px]"
      } ${
        d.light
          ? "shadow-[0_8px_18px_-8px_rgb(0_0_0/0.7),inset_0_-2px_0_rgb(0_0_0/0.08)]"
          : "shadow-[0_8px_18px_-8px_rgb(0_0_0/0.7),inset_0_0_0_1px_rgb(255_255_255/0.08)]"
      }`}
      style={{ background: d.bg }}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full">
        {d.glyph}
      </svg>
      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(255_255_255/0.24),transparent_48%)]" />
    </span>
  );
}
