import BenefitCard from "./BenefitCard";
import "./StoreBenefits.css";
export default function StoreBenefits() {
  return (
    <div id="About" className="container">
      <div className=" box-1 row g-3">
        <div className=" col-md-4">
           
          <BenefitCard  icon={"bi-truck"} title={"Free Shipping"} description={"On orders over $50"}  />
          
        </div>

        <div className="col-md-4">
          <BenefitCard icon={"bi-shield-check"} title={"Secure Payment"} description={"Your information is safe"} />
        </div>

        <div className="col-md-4">
          <BenefitCard icon={"bi-headset"} title={"24/7 Support"} description={"We're here to help"} />
        </div>


        <div className="col-md-4">
          <BenefitCard icon={"bi-arrow-repeat"} title={"Easy Returns"} description={"Hassle-Free returns"} />
        </div>
      </div>
    </div>
  );
}