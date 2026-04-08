import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type CartItem = {
    name: string;
    price: number;
    count: number;
    image: string
};

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action: PayloadAction<CartItem>) => {

            const item = state.items.find(i => i.name === action.payload.name);
            if (item) {
                item.count += 1;
            } else {
                state.items.push(action.payload);
            }

        },
        removeItem: (state, action: PayloadAction<CartItem>) => {
            const index = state.items.findIndex(i => i.name === action.payload.name);
            if (index === -1) return;

            if (state.items[index].count > 1) {
                state.items[index].count -= 1;
            } else {
                state.items.splice(index, 1);
            }
        },

        clearItem: (state) => {
            state.items = [];
            console.log("state 45", state.items)
        },
    },
});

export const { addItem, clearItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
