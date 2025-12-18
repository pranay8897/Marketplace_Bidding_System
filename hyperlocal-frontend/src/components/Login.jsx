import React, { useState } from "react";
import { MDBContainer, MDBInput, MDBBtn, MDBCard, MDBCardBody, MDBRow, MDBCol } from "mdb-react-ui-kit";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login(){
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    try {
      await login(username, password);
      nav("/");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MDBContainer fluid className="p-0">
      <MDBRow className="g-0">
        {/* Left Side - Brand/Info Section */}
        <MDBCol md="6" className="d-none d-md-flex bg-primary text-white justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
          <div className="text-center p-5">
            <div className="mb-4">
              <h1 className="display-4 fw-bold mb-3">🏪 HyperLocal</h1>
              <p className="lead mb-4">Your Local Marketplace</p>
            </div>
            <div className="border-top border-white pt-4">
              <h5 className="mb-3">Discover Local Treasures</h5>
              <p className="small opacity-75">
                Join thousands of buyers and sellers in your community. 
                Real-time bidding, secure transactions, and local connections.
              </p>
            </div>
          </div>
        </MDBCol>

        {/* Right Side - Login Form */}
        <MDBCol md="6" className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
          <div className="w-100" style={{ maxWidth: "400px" }}>
            <div className="text-center mb-5">
              <h2 className="fw-bold text-primary mb-2">Welcome Back</h2>
              <p className="text-muted">Sign in to your account</p>
            </div>

            <MDBCard className="shadow-sm border-0">
              <MDBCardBody className="p-5">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    <div>{error}</div>
                  </div>
                )}

                <form onSubmit={submit}>
                  <div className="mb-4">
                    <MDBInput
                      label="Username or Email"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      size="lg"
                      className="rounded-3"
                    />
                  </div>

                  <div className="mb-4">
                    <MDBInput
                      label="Password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      size="lg"
                      className="rounded-3"
                    />
                  </div>

                  <MDBBtn 
                    type="submit" 
                    block 
                    size="lg" 
                    className="rounded-3 py-3 fw-bold"
                    disabled={isLoading}
                    style={{ backgroundColor: '#1976d2', border: 'none' }}
                  >
                    {isLoading ? (
                      <>
                        <div className="spinner-border spinner-border-sm me-2" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        Signing In...
                      </>
                    ) : (
                      'Sign In'
                    )}
                  </MDBBtn>
                </form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-3">Don't have an account?</p>
                  <Link to="/register">
                    <MDBBtn 
                      outline 
                      color="primary" 
                      block 
                      size="lg" 
                      className="rounded-3 fw-bold"
                    >
                      Create New Account
                    </MDBBtn>
                  </Link>
                </div>

                <div className="text-center mt-4 pt-3 border-top">
                  <small className="text-muted">
                    By continuing, you agree to our Terms of Service and Privacy Policy
                  </small>
                </div>
              </MDBCardBody>
            </MDBCard>

            <div className="text-center mt-4">
              <small className="text-muted">
                © 2024 HyperLocal Marketplace. All rights reserved.
              </small>
            </div>
          </div>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
}