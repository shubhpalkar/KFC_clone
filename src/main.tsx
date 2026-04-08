import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import routerData from './router.tsx'
import { Provider } from 'react-redux'
import { persistor, store } from "./utils/store/store.tsx";
import { PersistGate } from 'redux-persist/integration/react'

const container = document.getElementById('root')

if (container) {
  const root = createRoot(container);

  root.render(
  <StrictMode>
     <Provider store={store}>
      <PersistGate loading= {<h1>Loading app...</h1>}  persistor={persistor}> 
    <RouterProvider router={routerData} />
    </PersistGate>
    </Provider>
  </StrictMode>,
)
}else {
    throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file.",
  )
}

