import React from 'react';
import "./SaleBanner.css";

export default function SaleBanner() {
  return (
    <section
      className="SaleBanner"
      id="SaleBanner"
      style={{
        backgroundImage: `url('${import.meta.env.BASE_URL}background2.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="SaleBanner-text">

        <p className="SaleBanner-p1">Special Offer</p>

        <h1 className="SaleBanner-description">
          30% OFF
        </h1>

        <p className="SaleBanner-p2">
          On Selected Items
        </p>

        <a href="https://wa.me/201208334148">
          <button className="SaleBanner-btn">
            Shop the Sale →
          </button>
        </a>

      </div>
    </section>
  );
}
