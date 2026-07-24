export default function TopBar({ onToggle, mobileOpen }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] flex h-24 items-center justify-between px-7 pointer-events-none md:px-12">
      <button
        onClick={onToggle}
        aria-expanded={mobileOpen}
        aria-label="Toggle menu"
        className="pointer-events-auto flex h-[82px] w-[82px] items-center justify-center rounded-full border border-line bg-invert-bg text-3xl text-invert-text shadow-[0_8px_22px_rgba(11,11,12,0.12)] backdrop-blur transition-colors hover:bg-white"
      >
        ☰
      </button>
      <span className="pointer-events-auto flex h-[82px] w-[82px] items-center justify-center rounded-full border border-line bg-invert-bg text-3xl text-invert-text shadow-[0_8px_22px_rgba(11,11,12,0.12)] backdrop-blur">
        ◐
      </span>
    </div>
  );
}
