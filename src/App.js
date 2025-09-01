import React from "react";
import Navbar from "./components/Navbar";
import ProductGallery from "./components/ProductGallery";
import ProductDetails from "./components/ProductDetails";
import ProductOptions from "./components/ProductOptions";
import PaymentOptions from "./components/PaymentOptions";
import BundleSuggestions from "./components/BundleSuggestions";
import "./Layout.css"; 

function App() {
  return (
    <div className="container">
      <Navbar />
      <main className="main">
        <section className="left">
          <ProductGallery />
        </section>
        <section className="center">
          <ProductDetails />
          <ProductOptions />
          <PaymentOptions />
          <BundleSuggestions />
        </section>
      </main>
    </div>
  );
}

export default App;
