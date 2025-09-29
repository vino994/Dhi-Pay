import React from "react";
import { Card } from "react-bootstrap";
import { MdPhoneIphone, MdDirectionsCar, MdTv, MdGridView } from "react-icons/md";
function RechargeSection() {
  return (
    <Card className="p-3 shadow-sm border-none" style={{border:'none'}}>
      <h5>Recharges</h5>
      <div className="d-flex justify-content-around text-center mt-3">
        <div>
          <img src="https://img.icons8.com/color/48/view-file.png" alt="Mobile" />
          <p>Mobile <br/>Recharge</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/48/car.png" alt="FASTag" />
          <p>FASTag <br/>Recharge</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/48/tv.png" alt="DTH" />
          <p>DTH <br/>Recharge</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/48/view-file.png" alt="View All" />
          <p>View All <br/>Products</p>
        </div>
      </div>
     <div className="bg-primary text-white  pe-4 px-4 pt-2 pb-2 mt-3 d-flex align-items-center justify-content-between" style={{borderRadius:'150px'}}>
  {/* Cashback Image */}
  <img
    src="https://img.icons8.com/color/48/money-bag.png"
    alt="Cashback"
    style={{ width: "40px", height: "40px" }}
  />

  {/* Offer Text */}
  <div className="flex-grow-1 px-2 text-start" 
   >
    <p className="mb-1 fw-bold" style={{fontSize:'18px'}}>Do Mobile Recharge and Win ₹100 cashback:Promo: TAKEITALL</p>
   
  </div>

  {/* Recharge Button */}
  <button className="btn btn-sm d-flex align-items-center"
   style={{width:'40%',
    textAlign:'center', 
    fontSize:'14px',
    display:'flex', 
    justifyContent:'center',
    alignItems:'center',gap:'20px',
    color:'#fff',
    border:'1px solid #fff',
    borderRadius:'20px',}}>
    Recharge <span className="ms-1">&rarr;</span>
  </button>
</div>

    </Card>
  );
}

export default RechargeSection;
