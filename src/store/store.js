import { configureStore } from "@reduxjs/toolkit";
import messageRuducer from "../slice/messageSlice";

export const store = configureStore({
  reducer: {
    message: messageRuducer,
  },
});

export default store;
