"use client";

import { useEffect, useRef, useState } from "react";

import {
  latestItems,
  menuSections,
  miniStories,
  mainStory,
  opinionItems,
  sections,
  sidebarStories,
  tickerItems,
  type TopStory,
} from "./downtown/data";
import Navbar from "./downtown/Navbar";
import NavDrawer from "./downtown/NavDrawer";
import TopStoriesCarousel from "./downtown/TopStoriesCarousel";
import SearchOverlay from "./downtown/SearchOverlay";
import LatestItemCard from "./downtown/cards/LatestItemCard";
import OpinionItemRow from "./downtown/cards/OpinionItemRow";
import TickerItemCard from "./downtown/cards/TickerItemCard";
import MainStoryCard from "./downtown/cards/MainStoryCard";
import MiniStoryCard from "./downtown/cards/MiniStoryCard";
import SidebarStoryCard from "./downtown/cards/SidebarStoryCard";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setTopStories } from "../store/topStoriesSlice";

type DowntownSectionProps = {
  initialTopStories: TopStory[];
};

export default function DowntownSection({
  initialTopStories,
}: DowntownSectionProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchButtonRef = useRef<HTMLButtonElement | null>(null);
  const dispatch = useAppDispatch();
  const topStories = useAppSelector((state) => state.topStories.items);

  useEffect(() => {
    if (initialTopStories.length && topStories.length === 0) {
      dispatch(setTopStories(initialTopStories));
    }
  }, [dispatch, initialTopStories, topStories.length]);

  const storiesToRender =
    topStories.length > 0 ? topStories : initialTopStories;

  return (
    <section className="w-full bg-[#f5f5f5] text-zinc-900">
      <div className="w-full bg-white">
        <div className="mx-auto w-full px-4 pt-2 sm:px-6 lg:px-8">
          <Navbar
            sections={sections}
            onMenuOpen={() => setMenuOpen(true)}
            onSearchToggle={() => setSearchOpen((prev) => !prev)}
            searchOpen={searchOpen}
            searchButtonRef={searchButtonRef}
          />
          <TopStoriesCarousel stories={storiesToRender} />
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-4 pb-12 pt-8 sm:px-6 lg:px-8">
        <div className="mt-8 grid gap-6 md:grid-cols-[2.1fr_1fr] lg:grid-cols-[1fr_2.1fr_1fr]">
          <aside className="hidden space-y-6 lg:block">
            <div className="bg-white px-5 py-5 shadow-sm">
              <div className="border-b border-zinc-200 pb-3">
                <h2 className="text-sm font-semibold text-zinc-900">
                  The Latest
                </h2>
                <div className="mt-2 h-[2px] w-8 bg-zinc-900" />
              </div>
              <ul className="mt-4 space-y-4 text-sm text-zinc-800">
                {latestItems.map((item) => (
                  <LatestItemCard key={item.title} item={item} />
                ))}
              </ul>
            </div>

            <div className="bg-white px-5 py-5 shadow-sm">
              <div className="border-b border-zinc-200 pb-3">
                <h2 className="text-sm font-semibold text-zinc-900">
                  Opinion
                </h2>
                <div className="mt-2 h-[2px] w-8 bg-zinc-900" />
              </div>
              <ul className="mt-4 space-y-3">
                {opinionItems.map((item) => (
                  <OpinionItemRow key={item} item={item} />
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-6">
            <div className="flex items-center gap-3 bg-white px-4 py-3 text-xs text-zinc-500 shadow-sm">
              <button
                className="flex h-9 w-9 items-center justify-center border border-zinc-200 text-lg text-zinc-500 hover:text-zinc-800"
                aria-label="Previous"
              >
                &lsaquo;
              </button>
              <div className="flex flex-1 items-center justify-between gap-4">
                {tickerItems.map((item, index) => (
                  <div
                    key={item.title}
                    className={`${
                      index === 0
                        ? "flex"
                        : index === 1
                        ? "hidden md:flex"
                        : "hidden lg:flex"
                    }`}
                  >
                    <TickerItemCard item={item} />
                  </div>
                ))}
              </div>
              <button
                className="flex h-9 w-9 items-center justify-center border border-zinc-200 text-lg text-zinc-500 hover:text-zinc-800"
                aria-label="Next"
              >
                &rsaquo;
              </button>
            </div>

            <MainStoryCard story={mainStory} />

            <div className="grid gap-6 sm:grid-cols-2 mt-20">
              {miniStories.map((story) => (
                <MiniStoryCard key={story.title} story={story} />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            {sidebarStories.map((story) => (
              <SidebarStoryCard key={story.title} story={story} />
            ))}
          </aside>
        </div>
      </div>

      <NavDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        sections={menuSections}
      />
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        anchorRef={searchButtonRef}
      />
    </section>
  );
}
