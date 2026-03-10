import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home.tsx";
import Cart from "../pages/Cart.tsx";
import ProductDetails from "../pages/ProductDetails.tsx";
import PageNotFound from "../pages/PageNotFound.tsx";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="cart" element={<Cart />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default AppRoutes;
