import { configureStore } from '@reduxjs/toolkit';
import budgetReducer from './slices/budgetSlice';
import foodTrackerReducer from './slices/foodTrackerSlice';

export const store = configureStore({
  reducer: {
    budget: budgetReducer,
    foodTracker: foodTrackerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
