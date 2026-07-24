import { navItems } from '../data/content';

export default function StatusBar({ activeSection }) {
  const currentFile = navItems.find((n) => n.id === activeSection)?.label || 'Home';

  return (
    <div className="fixed left-0 right-0 bottom-0 h-[34px] bg-surface border-t border-line flex items-center justify-between px-5 font-mono text-[0.7rem] text-text-faint z-[55]">
      <div className="flex gap-[18px] items-center">
        <span>
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7fd88f] mr-1.5" />
          ready
        </span>
        <span className="before:content-['⎇_']">main</span>
      </div>
      <div className="flex gap-[18px] items-center">
        <span>{currentFile}</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
