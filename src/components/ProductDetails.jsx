import React, { useState } from "react";
import "./ProductDetails.css";

function ProductDetails() {
  const [open, setOpen] = useState(false);

  return (
    <div className="details">
      <h1>Manuka Honey</h1>

     
      <div className="umf-mgo">
        <span>
          UMF<sup>24+</sup>
        </span>
        <span>MGO 1122+</span>
      </div>

    
      <div className="info-pill" onClick={() => setOpen(true)}>
        <p>What is UMF and MGO?</p>
      </div>

  
      {open && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-section">
              <strong>UMF</strong> is the strength and purity rating of Manuka honey.
              <div className="scale">
                <span className="orange">10+</span>
                <span className="red">15+</span>
                <span className="pink">20+</span>
                <span className="purple">24+</span>
                <span className="teal">26+</span>
                <span className="green">28+</span>
                <span className="blue">30+</span>
              </div>
              <p className="note">
                The higher the number, the greater the potency and rarity of Manuka honey.
              </p>
            </div>

            <div className="modal-section">
              <strong>MGO</strong> is the key natural compound that gives Manuka honey its special antibacterial strength.
              <div className="scale">
                <span className="orange">263+</span>
                <span className="red">514+</span>
                <span className="pink">829+</span>
                <span className="purple">1122+</span>
                <span className="teal">1282+</span>
                <span className="green">1450+</span>
                <span className="blue">1620+</span>
              </div>
              <p className="note">
                The higher the number, the higher the antibacterial properties in the honey.
              </p>
            </div>

            <button className="close-btn" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}

   
      <div className="top-row">
        <p>The Optimiser</p>
        <p>★★★★★ (825 reviews)</p>
      </div>

      <p>
        For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is powerfully active, sourced from wild and rugged
        locations around Aotearoa New Zealand and great for almost all uses. It has a full, delicious flavour and your body will love you for it.
      </p>

      <div className="certifications">
        <img src="/unique.png" alt="unique" />
        <img src="/verifed.png" alt="verified" />
        <img src="/free.png" alt="free" />
        <img src="/fiazz.png" alt="fiazz" />
        <img src="/new.png" alt="new" />
        <img src="/mgo.png" alt="mgo" />
      </div>
    </div>
  );
}

export default ProductDetails;
