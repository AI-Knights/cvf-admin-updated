import { cbApiSlice } from "@/Slices/ApiSlices/ApiSlices";
import { configureStore } from "@reduxjs/toolkit";
import newEmail from "@/Slices/forgotPassword/email_slice";

export const store = configureStore({
  reducer: {
    emailInfo: newEmail,
    [cbApiSlice.reducerPath]: cbApiSlice.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cbApiSlice.middleware),
});


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch