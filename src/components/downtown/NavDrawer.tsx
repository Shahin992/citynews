"use client";

type NavDrawerProps = {
  open: boolean;
  onClose: () => void;
  sections: string[];
};

export default function NavDrawer({ open, onClose, sections }: NavDrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      <button
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        aria-label="Close menu"
      />
      <div className="relative z-10 h-full w-[82%] max-w-sm bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <label className="flex w-full items-center gap-3 rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-500">
            <input
              className="w-full bg-transparent text-sm text-zinc-700 outline-none placeholder:text-zinc-400"
              placeholder="Search..."
            />
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 text-zinc-700"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                d="m21 21-4.3-4.3m1.8-4.4a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />
            </svg>
          </label>
          <button
            className="ml-4 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200"
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6l-12 12" />
            </svg>
          </button>
        </div>

        <nav className="mt-6 space-y-4 text-sm font-semibold text-zinc-800">
          {sections.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </nav>

        <div className="mt-auto pt-10 text-xs text-zinc-400">
          <div className="flex items-center gap-4 text-zinc-600">
            <span>fb</span>
            <span>x</span>
            <span>yt</span>
            <span>rss</span>
          </div>
          <p className="mt-4">© 2026 JNews</p>
          <p>theme by Jegtheme.</p>
        </div>
      </div>
    </div>
  );
}
