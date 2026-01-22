"use client";

import { useRef } from "react";

import type { TopStory } from "./data";
import TopStoryCard from "./cards/TopStoryCard";

type TopStoriesCarouselProps = {
  stories: TopStory[];
};

export default function TopStoriesCarousel({
  stories,
}: TopStoriesCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollerRef.current) {
      return;
    }

    const firstCard = scrollerRef.current.querySelector<HTMLElement>(
      "[data-topstory-card]"
    );
    const cardWidth = firstCard?.offsetWidth ?? 280;
    const delta = direction === "left" ? -cardWidth : cardWidth;
    scrollerRef.current.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="mt-4 border-b border-zinc-200 pb-6">
      <div className="group relative">
        <button
          className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-lg text-zinc-700 opacity-0 shadow-sm transition hover:text-zinc-900 group-hover:opacity-100"
          onClick={() => handleScroll("left")}
          aria-label="Scroll left"
        >
          &lsaquo;
        </button>
        <button
          className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white text-lg text-zinc-700 opacity-0 shadow-sm transition hover:text-zinc-900 group-hover:opacity-100"
          onClick={() => handleScroll("right")}
          aria-label="Scroll right"
        >
          &rsaquo;
        </button>

        <div
          ref={scrollerRef}
          className="flex gap-0 overflow-x-auto pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {stories.map((story, index) => (
            <div
              key={story.title}
              className={`flex-none w-full border-r border-zinc-200 md:w-1/2 lg:w-[320px] ${
                index === stories.length - 1 ? "border-r-0" : ""
              }`}
            >
              <TopStoryCard story={story} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
