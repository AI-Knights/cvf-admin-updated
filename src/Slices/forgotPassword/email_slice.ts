import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface dataType {
  email: string;
}

const EmailSlice = createSlice({
  name: "emailStore",
  initialState: {
    email: "",
  } as dataType,
  reducers: {
    newEmail(state, action: PayloadAction<dataType>) {
      state.email = action.payload.email;
    },
  },
});

export const { newEmail } = EmailSlice.actions;
export default EmailSlice.reducer;
