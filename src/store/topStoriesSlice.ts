import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { TopStory } from "../components/downtown/data";

type TopStoriesState = {
  items: TopStory[];
};

const initialState: TopStoriesState = {
  items: [],
};

const topStoriesSlice = createSlice({
  name: "topStories",
  initialState,
  reducers: {
    setTopStories(state, action: PayloadAction<TopStory[]>) {
      state.items = action.payload;
    },
  },
});

export const { setTopStories } = topStoriesSlice.actions;
export default topStoriesSlice.reducer;
