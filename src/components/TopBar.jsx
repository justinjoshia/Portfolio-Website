export default function TopBar({ onToggle, mobileOpen }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] flex h-20 items-center px-5 pointer-events-none md:h-24 md:px-12">
      {!mobileOpen && (
        <button
          onClick={onToggle}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full border border-line bg-invert-bg text-2xl text-invert-text shadow-[0_8px_22px_rgba(11,11,12,0.12)] backdrop-blur transition-colors hover:bg-white md:h-[82px] md:w-[82px] md:text-3xl"
        >
          ☰
        </button>
      )}
    </div>
  );
}
