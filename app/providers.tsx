"use client";

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "../src/utils/store/store";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={<h1>Loading app...</h1>} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}


