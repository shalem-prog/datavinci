import React from "react";
import "./BundleSuggestions.css";

function BundleSuggestions() {
  const umfOptions = ["UMF™ 10+", "UMF™ 15+", "UMF™ 20+", "UMF™ 24+", "UMF™ 26+", "UMF™ 28+", "UMF™ 30+"];

  return (
    <div className="bundle">

      <div>
        <img src="/bundel.png" alt="bundle" className="bundle-img" />
      </div>


      <div className="rewards">
        <img src="/reward.png" alt="rewards" />
        <p>
          Colourclub members earn up to <b>56</b> reward points when buying this item. Sign up or log in
        </p>
      </div>


      <div className="delivery">
        <p>
          DELIVERY <br /> <b>FREE DELIVERY ON ORDERS OVER $30</b>
        </p>
        <p>
          ESTIMATED DELIVERY DATE: <br /> <b>Jun 9 - Jun 13</b>
        </p>
      </div>

      <div className="afterpay">
        <p>
          AFTER PAY <br />
          or 4 interest-free payments of $13.97 with{" "}
          <img src="/afterpay.png" alt="Afterpay" />
        </p>
      </div>

      <div className="umf">
        <p>UMF™ SCALE</p>
        <div className="umf-options">
          {umfOptions.map((label, i) => (
            <span key={i} className={label === "UMF™ 24+" ? "active" : ""}>
              {label}
            </span>
          ))}
        </div>
      </div>

      
      <div className="taste">
        <p className="taste-header">TASTE PROFILE</p>
        <div className="taste-labels">
          <span>Clean & Intense</span>
          <span>Bold & Intense</span>
        </div>
        <input type="range" min="1" max="10" defaultValue="5" />
      </div>
    </div>
  );
}

export default BundleSuggestions;
