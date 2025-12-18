import React from "react";
import { MDBNavbar, MDBContainer, MDBNavbarBrand, MDBBtn } from "mdb-react-ui-kit";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <MDBNavbar light bgColor="light">
      <MDBContainer className="d-flex justify-content-between align-items-center">
        {/* Brand */}
        <MDBNavbarBrand style={{ cursor: "pointer" }} onClick={() => nav("/")}>
          HyperLocal
        </MDBNavbarBrand>

        {/* Page Navigation (Only visible when logged in) */}
        {user && (
          <div className="me-3">
            <MDBBtn size="sm" color="secondary" className="me-2" onClick={() => nav("/")}>
              Dashboard
            </MDBBtn>
            <MDBBtn size="sm" color="secondary" onClick={() => nav("/listings")}>
              Listings
            </MDBBtn>
          </div>
        )}

        {/* Auth Section */}
        <div>
          {user ? (
            <>
              <span className="me-3">Hello, {user.username}</span>
              <MDBBtn
                size="sm"
                color="danger"
                onClick={() => {
                  logout();
                  nav("/login");
                }}
              >
                Logout
              </MDBBtn>
            </>
          ) : (
            <>
              <MDBBtn size="sm" onClick={() => nav("/login")} className="me-2">
                Login
              </MDBBtn>
              <MDBBtn size="sm" onClick={() => nav("/register")}>
                Register
              </MDBBtn>
            </>
          )}
        </div>
      </MDBContainer>
    </MDBNavbar>
  );
}
