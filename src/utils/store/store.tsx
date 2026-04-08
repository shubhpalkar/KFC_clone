import { combineReducers, configureStore } from "@reduxjs/toolkit";
import menuReducer from "./menuSlice";
import cardReducer from "./cardSlice";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import storage from 'redux-persist/lib/storage';


const rootReducer = combineReducers({
    menu: menuReducer,
    card: cardReducer
})

const persistConfig = {
    key: "root",
    storage,
    whitelist: ['menu','card']
}

const persistedMenuReducer = persistReducer(persistConfig, rootReducer)


export const store = configureStore({
    reducer: persistedMenuReducer,
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({
            isImmutableDefault: false,
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PURGE, REGISTER, PERSIST],
            }
        })
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;
