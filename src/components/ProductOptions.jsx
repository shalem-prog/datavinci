import React from "react";
import "./ProductOptions.css";

function ProductOptions() {
  return (
    <div className="options">
      <div className="size">
        <p style={{ fontFamily: "Segoe UI, sans-serif" }}>SIZE (SELECT ONE)</p>
        <p style={{ fontFamily: "Segoe UI, sans-serif" }}>Variant: 125g | 4.4oz</p>
      </div>
      <div className="variant-row">
        <img src="small.png" alt="125g" />
        <img src="manuka.png" alt="250g" />
        <img src="smallsp.png" alt="500g" />
        <img src="big.png" alt="500g" />
        <img src="bigsp.png" alt="500g" />
        <img src="va.png" alt="500g" />
        <img src="smoother.png" alt="500g" />
      </div>
    </div>
  );
}

export default ProductOptions;
