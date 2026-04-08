import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Menu = {
    additionalProperties: string[],
    availability: string[],
    cartLevelAddOns: string[],
    categories: string[],
    content: string[],
    displayOrder: string[],
    dname: string[],
    id: string,
    imageName: string[],
    isHidden: boolean,
    isTimeSpecific: boolean,
    longDescription: string[],
    name: string,
    products: string[],
    shortDescription: string[],
    showNoCategoryTimings: boolean,
    url: string
}

interface MenuState {
  categoriesById: Record<string, Menu>,
  productById: Menu[]
}


const initialState: MenuState = { categoriesById : {}, productById: []}

const MenuSlice = createSlice({
    name: "menu",
    initialState,
    reducers: {
        setMenu: (_state, action: PayloadAction<Menu[]>) => {
            console.log("menu---", action.payload)
            _state.productById = action.payload
            action.payload.forEach((menu: any) => {
                _state.categoriesById[menu.id] = menu
            })
        },
    },
})

export const { setMenu } = MenuSlice.actions;

export default MenuSlice.reducer;
