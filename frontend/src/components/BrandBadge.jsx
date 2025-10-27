import React from "react";

const brands = {
  Google: { bg: "#ffffff", ring: "#dadce0", text: "#1f1f1f", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <g fill="none" strokeWidth="2">
        <path d="M12 2a10 10 0 1 0 9.5 13" stroke="#4285F4" />
        <path d="M12 2a10 10 0 0 1 6.9 2.7" stroke="#EA4335" />
        <path d="M22 12a10 10 0 0 1-10 10" stroke="#34A853" />
        <path d="M4 16a10 10 0 0 1 0-8" stroke="#FBBC05" />
      </g>
    </svg>
  ) },
  Bing: { bg: "#ffffff", ring: "#cce5df", text: "#146c63", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path fill="#008373" d="M6 2v14l7 6 5-3-7-5 7-3-9-6z" />
    </svg>
  ) },
  Yandex: { bg: "#ffffff", ring: "#f1c5c5", text: "#d70000", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path fill="#d70000" d="M10 3h4v9l3 9h-3l-2-7-2 7H7l3-9z" />
    </svg>
  ) },
  Baidu: { bg: "#ffffff", ring: "#c7d6f9", text: "#1a73e8", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <g fill="#1a73e8"><circle cx="7" cy="10" r="3" /><circle cx="13" cy="7" r="2.5"/><circle cx="17" cy="12" r="2.8"/><circle cx="10" cy="15" r="2.2"/><rect x="9" y="17" width="8" height="3" rx="1.2"/></g>
    </svg>
  ) },
  TinEye: { bg: "#ffffff", ring: "#bcd7e6", text: "#0f4c81", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <g fill="none" stroke="#0f4c81" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M3 12h3M18 12h3"/></g>
    </svg>
  ) },
  DuckDuckGo: { bg: "#ffffff", ring: "#ffd7c2", text: "#de5833", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="#ff8c42"/>
      <path d="M9 9c2-2 4-2 6 0-2 0-3 1-3 3 0 2 1 3 3 3-2 2-4 2-6 0" fill="#fff"/>
    </svg>
  ) },
  Reddit: { bg: "#ffffff", ring: "#ffd0c7", text: "#ff4500", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <g fill="#ff4500"><circle cx="12" cy="13" r="6"/><circle cx="7" cy="10" r="2"/><circle cx="17" cy="10" r="2"/></g>
    </svg>
  ) },
  Pinterest: { bg: "#ffffff", ring: "#f8c7d0", text: "#e60023", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path fill="#e60023" d="M12 2a9 9 0 0 0-3 17l1-4c-2-3 2-7 5-5 2 2 0 6-2 6-1 0-2-1-1-2l-2 8h2a9 9 0 0 0 0-18z" />
    </svg>
  ) },
  Yahoo: { bg: "#ffffff", ring: "#e2d5ff", text: "#6001d2", badge: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path fill="#6001d2" d="M4 6h4l3 6 3-6h4l-5 12h-4z" />
    </svg>
  ) },
};

export const BrandBadge = ({ name }) => {
  const b = brands[name] || { bg: "#fff", ring: "#e5e7eb", text: "#111827", badge: null };
  return (
    <div className="flex items-center gap-2 text-sm" title={name}>
      <span className="inline-flex items-center justify-center h-6 w-6 rounded-full ring-1" style={{ background: b.bg, ringColor: b.ring, boxShadow: "0 1px 0 rgba(16,24,40,.04) inset" }}>
        {b.badge}
      </span>
      <span style={{ color: b.text }}>{name}</span>
    </div>
  );
};
export default BrandBadge;
