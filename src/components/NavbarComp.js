import React, { useState } from "react";
import { Navbar, Nav, Container, Button, NavDropdown, Image } from "react-bootstrap";
import { FaDownload } from "react-icons/fa";
import "../styles/NavbarComp.css";

function NavbarComp() {
  const [showDropdown, setShowDropdown] = useState(null);

  const handleMouseEnter = (menu) => setShowDropdown(menu);
  const handleMouseLeave = () => setShowDropdown(null);

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        {/* Logo */}
        <Navbar.Brand href="#">
          <span className="ms-2 fw-bold">Paytm UPI</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center flex-nowrap">

            {/* Menus with dropdowns */}
            <NavDropdown
              title="Recharge & Bills"
              id="recharge-bills"
              show={showDropdown === "recharge"}
              onMouseEnter={() => handleMouseEnter("recharge")}
              onMouseLeave={handleMouseLeave}
              className="custom-dropdown"
              align="center"
            >
              <div className="dropdown-arrow"></div>
              <NavDropdown.Item href="#">Mobile Recharge</NavDropdown.Item>
              <NavDropdown.Item href="#">DTH Recharge</NavDropdown.Item>
              <NavDropdown.Item href="#">Electricity Bill</NavDropdown.Item>
              <NavDropdown.Item href="#">Water Bill</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Ticket Booking"
              id="ticket-booking"
              show={showDropdown === "ticket"}
              onMouseEnter={() => handleMouseEnter("ticket")}
              onMouseLeave={handleMouseLeave}
              className="custom-dropdown"
            >
              <div className="dropdown-arrow"></div>
              <NavDropdown.Item href="#">Flights</NavDropdown.Item>
              <NavDropdown.Item href="#">Trains</NavDropdown.Item>
              <NavDropdown.Item href="#">Buses</NavDropdown.Item>
              <NavDropdown.Item href="#">Events</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Payments & Services"
              id="payments-services"
              show={showDropdown === "payments"}
              onMouseEnter={() => handleMouseEnter("payments")}
              onMouseLeave={handleMouseLeave}
              className="custom-dropdown"
              align="center"
            >
              <div className="dropdown-arrow"></div>
              <NavDropdown.Item href="#">Send Money</NavDropdown.Item>
              <NavDropdown.Item href="#">Request Money</NavDropdown.Item>
              <NavDropdown.Item href="#">UPI Payments</NavDropdown.Item>
              <NavDropdown.Item href="#">Wallet</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Paytm for Business"
              id="paytm-business"
              show={showDropdown === "business"}
              onMouseEnter={() => handleMouseEnter("business")}
              onMouseLeave={handleMouseLeave}
              className="custom-dropdown"
            >
              <div className="dropdown-arrow"></div>
              <NavDropdown.Item href="#">Merchant Services</NavDropdown.Item>
              <NavDropdown.Item href="#">POS Machines</NavDropdown.Item>
              <NavDropdown.Item href="#">QR Code Payments</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown
              title="Company"
              id="company"
              show={showDropdown === "company"}
              onMouseEnter={() => handleMouseEnter("company")}
              onMouseLeave={handleMouseLeave}
              className="custom-dropdown"
            >
              <div className="dropdown-arrow"></div>
              <NavDropdown.Item href="#">About Us</NavDropdown.Item>
              <NavDropdown.Item href="#">Careers</NavDropdown.Item>
              <NavDropdown.Item href="#">Investor Relations</NavDropdown.Item>
              <NavDropdown.Item href="#">Blog</NavDropdown.Item>
            </NavDropdown>

            {/* Action buttons grouped together */}
            <div className="d-flex flex-nowrap ms-3" >
              <Button variant="" className="me-2 d-flex align-items-center"style={{ fontSize: '14px' }}
>
                <FaDownload className="me-2" /> Download App
              </Button>

              <Button variant="primary" className="d-flex align-items-center">
                <Image
                  src="https://via.placeholder.com/28"
                  roundedCircle
                  width="28"
                  height="28"
                  className="me-2 bg-white border"
                />
                Sign In
              </Button>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComp;
