export default function ThemeToggle() {
  return (
    <button type="button" aria-label="Toggle theme" className="themeToggle">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="9" r="5" />
        <path d="M9 3v2M9 13v2M3 9h2M13 9h2M4.93 4.93l1.41 1.41M11.66 11.66l1.41 1.41M3 16l1.41-1.41M16 3l-1.41 1.41" />
      </svg>
    </button>
  )
}
