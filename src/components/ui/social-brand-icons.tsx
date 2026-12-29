type BrandIconProps = {
  className?: string;
};

export function InstagramBrandIcon({ className }: BrandIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFDC80" />
          <stop offset="0.35" stopColor="#F77737" />
          <stop offset="0.68" stopColor="#E1306C" />
          <stop offset="1" stopColor="#833AB4" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#instagram-gradient)" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="url(#instagram-gradient)" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="#E1306C" />
    </svg>
  );
}

export function GmailBrandIcon({ className }: BrandIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3.5 5.5 12 12l8.5-6.5v13H17V9.5L12 13.3 7 9.5v9H3.5v-13Z" fill="#EA4335" />
      <path d="M3.5 5.5 12 12l8.5-6.5L17 3.5 12 7.3 7 3.5 3.5 5.5Z" fill="#4285F4" />
      <path d="M3.5 5.5V18.5H7V9.5L3.5 5.5Z" fill="#34A853" />
      <path d="M20.5 5.5V18.5H17V9.5L20.5 5.5Z" fill="#FBBC04" />
    </svg>
  );
}
