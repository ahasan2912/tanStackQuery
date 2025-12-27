import { Route, Routes } from "react-router-dom";
import Products from "./components/Products";
import Navbar from "./components/Navbar";
import ProductDetails from "./pages/ProductDetails";
import AddProducts from "./pages/AddProducts";

const App = () => {
  return (
    <div className="bg-gray-200 h-screen">
      <Navbar />
      <Routes>
        <Route path="/" />
        <Route path="/product" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/add-product" element={<AddProducts />} />
      </Routes>
    </div>
  );
};

export default App;
