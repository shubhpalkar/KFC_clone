import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Support from "./components/support";
import MenuCatergory from "./components/dashboardMenu";
import MenuList from "./components/menuList";
import CartList from "./components/cart";
import Promotions from "./components/promotions";
import SignUp from "./components/signUp";
import SignIn from "./components/signIn";

const routerData = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      {
        path: "support",
        element: <Support/>
      },
      {
        path: "/",
        element: <MenuCatergory/>
      },
      {
        path: "menuList/:id",
        element: <MenuList/>
      },
      {
        path: "cart",
        element: <CartList/>
      },
      {
        path: "promotions",
        element: <Promotions/>
      },
      {
        path: "signUp",
        element: <SignUp/>
      },
      {
        path: "signIn",
        element: <SignIn/>
      }
    ]
}
])


export default routerData;
