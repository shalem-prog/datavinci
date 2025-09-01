import React from "react";
import "./ProductGallery.css";

function ProductGallery() {
  return (
    <div className="gallery">
      
      <div className="main-image">
        <img src="/Container.png" alt="Manuka Honey Jar" />
      </div>


      <div className="row">
        <img src="/sp.png" alt="Thumb 1" />
        <img src="/bottle.png" alt="Thumb 2" />
      </div>

      <div className="full-row">
        <img src="/man.png" alt="Thumb full" />
      </div>

   
      <div className="row">
        <img src="/orange.png" alt="Thumb 3" />
        <img src="b.png" alt="Thumb 4" />
      </div>

   
      <div className="row">
        <img src="/yoga.png" alt="Thumb 5" />
        <img src="honey.png" alt="Thumb 6" />
      </div>
    </div>
  );
}

export default ProductGallery;
