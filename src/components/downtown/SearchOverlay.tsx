"use client";

import { useEffect, useState } from "react";

type SearchOverlayProps = {
  open: boolean;
  onClose: () => void;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
};

type Position = {
  top: number;
  left: number;
  width: number;
  height: number;
};

export default function SearchOverlay({
  open,
  onClose,
  anchorRef,
}: SearchOverlayProps) {
  const [position, setPosition] = useState<Position | null>(null);

  useEffect(() => {
    if (!open || !anchorRef.current) {
      return;
    }

    const updatePosition = () => {
      if (!anchorRef.current) {
        return;
      }

      const rect = anchorRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const popupWidth =
        viewportWidth <= 577
          ? Math.round(viewportWidth * 0.9)
          : viewportWidth <= 1024
            ? Math.round(viewportWidth * 0.9)
            : 325;
      const top = rect.bottom + window.scrollY + 6;
      const left = Math.min(
        Math.max(8, rect.right + window.scrollX - popupWidth),
        window.scrollX + viewportWidth - popupWidth - 8
      );
      setPosition({ top, left, width: popupWidth, height: 78 });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
    };
  }, [open, anchorRef]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">
      <button
        className="absolute inset-0 bg-black/10"
        onClick={onClose}
        aria-label="Close search"
      />
      <div
        className="absolute z-10"
        style={
          position
            ? {
                top: position.top,
                left: position.left,
                width: position.width,
                height: position.height,
              }
            : { top: 0, left: 0, width: 325, height: 78 }
        }
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex h-full items-center gap-3 rounded-sm border border-zinc-200 bg-white px-5 py-5 shadow-sm">
          <input
            className="w-full rounded-sm border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 placeholder:text-zinc-400 focus:border-zinc-300 focus:outline-none"
            placeholder="Search..."
          />
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-4 w-4 text-zinc-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              d="m21 21-4.3-4.3m1.8-4.4a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
