import { createSlice } from "@reduxjs/toolkit";

interface BidState {
  bids: any[];
}

const initialState: BidState = {
  bids: [],
};

const bidSlice = createSlice({
  name: "bids",
  initialState,
  reducers: {
    setBids(state, action) {
      state.bids = action.payload;
    },
  },
});

export const { setBids } = bidSlice.actions;
export default bidSlice.reducer;
