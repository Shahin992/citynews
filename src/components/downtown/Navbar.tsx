"use client";

type NavbarProps = {
  sections: string[];
  onMenuOpen: () => void;
  onSearchToggle: () => void;
  searchOpen: boolean;
  searchButtonRef: React.RefObject<HTMLButtonElement | null>;
};

export default function Navbar({
  sections,
  onMenuOpen,
  onSearchToggle,
  searchOpen,
  searchButtonRef,
}: NavbarProps) {
  return (
    <div className="border-b border-zinc-200 bg-white pb-4 text-center">
      <div className="flex items-center justify-center py-3 text-lg font-semibold uppercase tracking-[0.35em] sm:text-2xl">
        The Downtown
      </div>
      <div className="mt-2 flex items-center justify-between border-t border-zinc-200 pt-3 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-800">
        <button
          className="flex h-9 w-9 items-center justify-center text-zinc-800"
          onClick={onMenuOpen}
          aria-label="Open menu"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <nav className="hidden flex-1 items-center justify-center gap-6 text-[11px] lg:flex">
          {sections.map((item, index) => (
            <span
              key={item}
              className={`flex items-center gap-1 border-b-2 pb-1 ${
                index === 0
                  ? "border-zinc-900 text-zinc-900"
                  : "border-transparent text-zinc-700 hover:border-zinc-900 hover:text-zinc-900"
              }`}
            >
              {item}
              {index === 0 ? (
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-3 w-3"
                >
                  <path
                    d="M3 4.5 6 7.5 9 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              ) : null}
            </span>
          ))}
        </nav>
        <button
          className="flex h-9 w-9 items-center justify-center text-zinc-800"
          aria-label={searchOpen ? "Close search" : "Open search"}
          onClick={onSearchToggle}
          ref={searchButtonRef}
        >
          {searchOpen ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6l-12 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                d="m21 21-4.3-4.3m1.8-4.4a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
