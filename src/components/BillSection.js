import React from "react";
import { Card } from "react-bootstrap";

function BillSection() {
  return (
    <Card className="p-3 shadow-sm" style={{border:'none'}}>
      <h5>Bill Payments</h5>
      <div className="d-flex justify-content-around text-center mt-3" >
        <div>
          <img src="https://img.icons8.com/color/48/light-on.png" alt="Electricity" />
          <p>Electricity<br/>Bills</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/48/health-graph.png" alt="Insurance" />
          <p>LIC / Insurance<br/>Bills</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/48/money-bag.png" alt="Loan EMI" />
          <p>Loan EMI<br/>Bills</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/48/view-file.png" alt="View All" />
          <p>View All<br/>Bills</p>
        </div>
      </div>
        <div className="text-white  pe-4 px-4 pt-2 pb-2 mt-3 d-flex align-items-center justify-content-between" 
        style={{borderRadius:'150px',backgroundColor:'#1b1883'}}>
  {/* Cashback Image */}
  <img
    src="https://img.icons8.com/color/48/money-bag.png"
    alt="Cashback"
    style={{ width: "40px", height: "40px" }}
  />

  {/* Offer Text */}
  <div className="flex-grow-1 px-2 text-start" 
   >
    <p className="mb-1 fw-bold" style={{fontSize:'18px'}}><strong>Broadband Recharge</strong> Bill due? pay now & get rewards</p>
   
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
    Paynow <span className="ms-1">&rarr;</span>
  </button>
</div>

    </Card>
  );
}

export default BillSection;
