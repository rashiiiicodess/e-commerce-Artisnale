import Home from "./pages/home";
import { BrowserRouter, Routes,Route } from "react-router-dom";
import ProductDetail from "./pages/productdetails";
import Navbar from "./components/navbar";
import Cart from "./pages/cart";
import WishList from "./pages/wishlist";
import { useAllProducts } from "./hooks/useAllProducts";
import Explore from "./pages/explore";
import Checkout from "./pages/checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/orders";

function App() {
   const { products, loading } = useAllProducts();
  return (
   
   <div>
    <BrowserRouter>
    <Navbar products={products} /> 

    <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/product/:id" element={<ProductDetail />} />
     <Route path="/cart" element={<Cart/>}/>
     <Route path="/wishlist" element={<WishList/>}/>
     <Route path="/explore" element={<Explore products={products} />} />
     <Route path="/checkout" element={<Checkout/>}/>
     <Route path="/order-success" element={<OrderSuccess/>}/>
     <Route path="/orders" element={<Orders/>}/>

    </Routes>

    </BrowserRouter>
   </div>
  );
}

export default App;