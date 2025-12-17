import React, { useState } from "react";
import NavbarComponent from "./Components/NavbarComponent";
import ProductGrid from "./Components/ProductGrid";
import Cart from "./Components/Cart";
import LaptopImage from "./Assets/LaptopImage.jpg";
import Smartphone from "./Assets/Smartphone.jpg";
import Headphones from "./Assets/Headphones.jpg";
import Watch from "./Assets/Watch.jpg";

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 60000,
      image: LaptopImage,
    },
    {
      id: 2,
      name: "Smartphone",
      price: 20000,
      image: Smartphone,
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      image: Headphones,
    },
    {
      id: 4,
      name: "Watch",
      price: 5000,
      image: Watch,
    },
  ];

  const addToCart = (product) => setCartItems([...cartItems, product]);
  const removeFromCart = (index) =>
    setCartItems(cartItems.filter((_, i) => i !== index));

  return (
    <>
      <NavbarComponent cartCount={cartItems.length} />
      <ProductGrid products={products} addToCart={addToCart} />
      <Cart
        show={showCart}
        handleClose={() => setShowCart(false)}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
      />
      <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
        <button className="btn btn-primary" onClick={() => setShowCart(true)}>
          View Cart
        </button>
      </div>
    </>
  );
};

export default App;
