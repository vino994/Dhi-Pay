import React from "react";
import { Card, Button, Row, Col } from "react-bootstrap";

function CreditInsuranceSection() {
  return (
    <div className="mt-5">
      {/* Blue Support Banner */}
      <div className="bg-primary text-white d-flex justify-content-between align-items-center p-3 rounded">
        <span>24x7 Trusted customer support to assist and help you in every step of your journey</span>
        <Button variant="light" className="text-primary fw-bold">
          Learn More →
        </Button>
      </div>

      {/* Two Card Section */}
      <Row className="mt-4">
        {/* Credit Card Section */}
        <Col md={6}>
          <Card className="p-4 shadow-sm border-0">
            <h5 className="fw-bold">One destination for <span className="text-primary">Credit Cards</span></h5>
            <p>
              Paytm HDFC, SBI Card & Axis Bank Credit Card with assured Cashback and incredible offers.
            </p>
            <Button variant="outline-primary" className="mt-2">Apply Now →</Button>
            <div className="mt-3">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/SBI-logo.svg/120px-SBI-logo.svg.png" alt="SBI" width="50" className="me-2"/>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/HDFC_Bank_Logo.svg/2560px-HDFC_Bank_Logo.svg.png" alt="HDFC" width="60" className="me-2"/>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Kotak_Mahindra_Bank_Logo.svg/2560px-Kotak_Mahindra_Bank_Logo.svg.png" alt="Kotak" width="60"/>
            </div>
          </Card>
        </Col>

        {/* Insurance Section */}
        <Col md={6}>
          <Card className="p-4 shadow-sm border-0">
            <h5 className="fw-bold">Insurance ka <span className="text-primary">Super Market</span></h5>
            <p>
              A Smart, Simple & Transparent Platform to Explore & Purchase Insurance.
            </p>
            <Button variant="outline-primary" className="mt-2">Get It Now →</Button>
            <div className="mt-3">
              <img src="https://img.icons8.com/color/96/umbrella.png" alt="Insurance" width="60"/>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default CreditInsuranceSection;
