import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import MainLayout from "../Layout.jsx/MainLayout";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist.jsx/Wishlist";
import ProductDetails from "../Pages/ProductDetails";
const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
        {
    index:true,
    hydrateFallbackElement:
<span className="loading loading-infinity loading-xl"></span>,
    loader: async () => {
          const res = await fetch(
            "https://raw.githubusercontent.com/shakilahmedatik/homeDecor/refs/heads/main/public/furnitureData.json"
          );
          const data = await res.json();
          return data;
        },
    Component:Home,
  },
  {
    path: "/products",
    Component:Products,
  },
  {
    path: "/wishlist",
    Component:Wishlist,
  },
  {
    path:"/productdetails/:id",
    Component:ProductDetails,
  }
    ]
  },
]);
 
export default router;