import { configureStore } from "@reduxjs/toolkit";

import topStoriesReducer from "./topStoriesSlice";

export const store = configureStore({
  reducer: {
    topStories: topStoriesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
