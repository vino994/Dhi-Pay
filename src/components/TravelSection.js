import React, { useState } from "react";
import { Card, Button, Form, Row, Col, Carousel, Nav } from "react-bootstrap";
import { FaPlaneDeparture, FaBus, FaTrain, FaGlobe } from "react-icons/fa"; 
import img1 from "../Assets/image-1.PNG";
import img2 from "../Assets/image-2.PNG";
import img3 from "../Assets/image-3.PNG";

const MarketingBanner = () => (
 <Row className="mb-4">
  <Col md={4}>
    <img src={img1} alt="Banner 1" className="img-fluid rounded shadow-sm" />
  </Col>
  <Col md={4}>
    <img src={img2} alt="Banner 2" className="img-fluid rounded shadow-sm" />
  </Col>
  <Col md={4}>
    <img src={img3} alt="Banner 3" className="img-fluid rounded shadow-sm" />
  </Col>
</Row>

);

function TravelSection() {
  const [activeTab, setActiveTab] = useState("flights");
  const [tripType, setTripType] = useState("oneWay");
  const [flightClass, setFlightClass] = useState("economy");
  const [busClass, setBusClass] = useState("seater");

  const renderTripOptions = () => {
    if (activeTab === "flights" || activeTab === "intlFlights") {
      return (
        <Form.Group as={Row} className="mb-3">
          <Col sm="auto">
            <Form.Check
              inline
              label="One Way"
              name="tripType"
              type="radio"
              id="oneWay"
              checked={tripType === "oneWay"}
              onChange={() => setTripType("oneWay")}
            />
            <Form.Check
              inline
              label="Round Trip"
              name="tripType"
              type="radio"
              id="roundTrip"
              checked={tripType === "roundTrip"}
              onChange={() => setTripType("roundTrip")}
            />
          </Col>
        </Form.Group>
      );
    }
    return null;
  };

  const renderClassOptions = () => {
    if (activeTab === "flights" || activeTab === "intlFlights") {
      return (
        <Form.Group as={Row} className="mb-3">
          <Col sm="auto">
            <Form.Label className="me-2">Class:</Form.Label>
            <Form.Check
              inline
              label="Economy"
              type="radio"
              name="flightClass"
              checked={flightClass === "economy"}
              onChange={() => setFlightClass("economy")}
            />
            <Form.Check
              inline
              label="Business"
              type="radio"
              name="flightClass"
              checked={flightClass === "business"}
              onChange={() => setFlightClass("business")}
            />
          </Col>
        </Form.Group>
      );
    } else if (activeTab === "bus") {
      return (
        <Form.Group as={Row} className="mb-3">
          <Col sm="auto">
            <Form.Label className="me-2">Seat Type:</Form.Label>
            <Form.Check
              inline
              label="Seater"
              type="radio"
              name="busClass"
              checked={busClass === "seater"}
              onChange={() => setBusClass("seater")}
            />
            <Form.Check
              inline
              label="Semi Sleeper"
              type="radio"
              name="busClass"
              checked={busClass === "semi"}
              onChange={() => setBusClass("semi")}
            />
            <Form.Check
              inline
              label="Sleeper"
              type="radio"
              name="busClass"
              checked={busClass === "sleeper"}
              onChange={() => setBusClass("sleeper")}
            />
            <Form.Check
              inline
              label="Upper Berth"
              type="radio"
              name="busClass"
              checked={busClass === "upper"}
              onChange={() => setBusClass("upper")}
            />
          </Col>
        </Form.Group>
      );
    }
    return null;
  };
const locationSuggestions = [
  "Delhi - DEL",
  "Mumbai - BOM",
  "Chennai - MAA",
  "Bangalore - BLR",
  "Hyderabad - HYD",
  "Kolkata - CCU",
  "Ahmedabad - AMD",
];

const [fromLocation, setFromLocation] = useState("Delhi - DEL");
const [toLocation, setToLocation] = useState("Mumbai - BOM");
const [showFromSuggestions, setShowFromSuggestions] = useState(false);
const [showToSuggestions, setShowToSuggestions] = useState(false);

const renderLocationInput = (label, value, setValue, showSuggestions, setShowSuggestions) => (
  <div className="position-relative w-100">
    <Form.Control
      type="text"
      value={value}
      placeholder={label}
      className="location-input"
      onFocus={() => setShowSuggestions(true)}
      onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
      onChange={(e) => setValue(e.target.value)}
    />
    {showSuggestions && (
      <div className="suggestion-box">
        {locationSuggestions
          .filter((loc) => loc.toLowerCase().includes(value.toLowerCase()))
          .map((loc, idx) => (
            <div
              key={idx}
              className="suggestion-item"
              onMouseDown={() => setValue(loc)}
            >
              {loc}
            </div>
          ))}
      </div>
    )}
  </div>
);

const renderFormFields = () => {
  switch (activeTab) {
    case "flights":
    case "intlFlights":
      return (
        <>
          <Col md={3}>
            {renderLocationInput("From", fromLocation, setFromLocation, showFromSuggestions, setShowFromSuggestions)}
          </Col>
          <Col md={3}>
            {renderLocationInput("To", toLocation, setToLocation, showToSuggestions, setShowToSuggestions)}
          </Col>
          <Col md={2}>
            <Form.Control type="date" className="date-input" />
          </Col>
          <Col md={2}>
            {tripType === "roundTrip" && <Form.Control type="date" className="date-input" />}
          </Col>
          <Col md={2}>
            <Button variant="primary" className="w-100">
              Search
            </Button>
          </Col>
        </>
      );
    case "bus":
    case "train":
      return (
        <>
          <Col md={3}>
            <Form.Control type="text" placeholder="From" className="location-input" />
          </Col>
          <Col md={3}>
            <Form.Control type="text" placeholder="To" className="location-input" />
          </Col>
          <Col md={4}>
            <Form.Control type="date" className="date-input" />
          </Col>
          <Col md={2}>
            <Button variant="primary" className="w-100">
              Search
            </Button>
          </Col>
        </>
      );
    default:
      return null;
  }
};



  const renderSpecialOffers = () => (
    <div className="mt-4">
      
      <Row className="gy-2 d-flex justify-content-start align-items-center">
         <Col md={3}>
          <Card className="p-4" style={{border:'none'}}>
            <h6>Speial Fares (Optional)</h6>
            <small style={{color:'#1ebd2e',fontWeight:''}}>Extra Savings</small>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="p-2 ">
            <h6 className="">Armed Forces</h6>
            <small style={{fontSize:'10px'}}>Up to ₹600 off</small>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="p-2">
            <h6 className="">Student</h6>
            <small style={{fontSize:'10px'}}>Extra baggage allowance</small>
          </Card>
        </Col>
        <Col md={2}>
          <Card className="p-2 ">
            <h6 className="">Senior Citizen</h6>
            <small style={{fontSize:'10px'}}>Up to ₹600 off</small>
          </Card>
        </Col>
      </Row>
    </div>
  );

  return (
    <div className="travel-section-wrapper">
      <MarketingBanner />

<Nav
  variant="tabs"
  activeKey={activeTab}
  onSelect={setActiveTab}
  className="mb-3 justify-content-start"
  style={{ border: "none" }}
>
  <Nav.Item className="text-center px-3">
    <Nav.Link eventKey="flights">
      <FaPlaneDeparture size={24} style={{ color: "#007bff" }} />
      <div style={{ fontSize: "14px" }}>Flights</div>
    </Nav.Link>
  </Nav.Item>

  <Nav.Item className="text-center px-3">
    <Nav.Link eventKey="bus">
      <FaBus size={24} style={{ color: "#28a745" }} />
      <div style={{ fontSize: "14px" }}>Bus</div>
    </Nav.Link>
  </Nav.Item>

  <Nav.Item className="text-center px-3">
    <Nav.Link eventKey="train">
      <FaTrain size={24} style={{ color: "#fd7e14" }} />
      <div style={{ fontSize: "14px" }}>Train</div>
    </Nav.Link>
  </Nav.Item>

  <Nav.Item className="text-center px-3">
    <Nav.Link eventKey="intlFlights">
      <FaGlobe size={24} style={{ color: "#6f42c1" }} />
      <div style={{ fontSize: "14px" }}>Intl. Flights</div>
    </Nav.Link>
  </Nav.Item>
</Nav>


      {/* Travel Form */}
      <Card className="p-4 shadow-sm">
        <h5 className="mb-3">Book Your Travel</h5>

        {renderTripOptions()}
        {renderClassOptions()}

        <Form>
          <Row className="align-items-end g-2">{renderFormFields()}</Row>
        </Form>

        {renderSpecialOffers()}
      </Card>
    </div>
  );
}

export default TravelSection;
