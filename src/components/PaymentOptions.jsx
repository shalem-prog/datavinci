import React from "react";
import "./PaymentOptions.css";

function PaymentOptions() {
  return (
    <div className="payment">

      <div className="size">
        <p>PAYMENT OPTION (SELECT ONE)</p>
      </div>

      <div className="payment-box">
        <div className="payment-buttons">
          <button className="btn-onetime">
            <span>One-time Purchase</span>
            <span>$55.88 USD</span>
          </button>

          <button className="btn-subscribe">
            <span>Subscribe & Save 20%</span>
            <span>$44.70 USD</span>
          </button>
        </div>
        <p>What is a Subscription?</p>
      </div>


      <div className="quantity">
        <p>SELECT QUANTITY</p>
        <div className="quantity-box">
          <div className="quantity-buttons">
            <button className="btn-qty">- 1 +</button>
            <button className="btn-cart">ADD TO CART</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentOptions;
