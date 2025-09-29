import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import NavbarComp from "./components/NavbarComp";
import RechargeSection from "./components/RechargeSection";
import BillSection from "./components/BillSection";
import TravelSection from "./components/TravelSection";
import CreditInsuranceSection from "./components/CreditInsuranceSection";
function App() {
  return (
    <div>
      {/* Navbar */}
      <NavbarComp />

      {/* Recharge and Bill Section */}
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-6">
            <RechargeSection />
          </div>
          <div className="col-md-6">
            <BillSection />
          </div>
        </div>
      </div>

      {/* Travel Section */}
      <div className="container mt-5">
        <TravelSection />
      </div>
      <div className="container mt-5">
  <CreditInsuranceSection />
</div>
    </div>
  );
}

export default App;
