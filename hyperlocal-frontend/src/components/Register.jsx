import React, { useState } from "react";
import { MDBContainer, MDBInput, MDBBtn, MDBCard, MDBCardBody, MDBRow, MDBCol, MDBRadio } from "mdb-react-ui-kit";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register(){
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    passwordHash: "",
    phone: "",
    fullName: "",
    role: "BUYER",
    latitude: "",
    longitude: "",
    radiusKm: 10
  });
  
  const { register } = useAuth();
  const nav = useNavigate();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            latitude: position.coords.latitude.toFixed(6),
            longitude: position.coords.longitude.toFixed(6)
          }));
        },
        (error) => {
          alert("Unable to get your location. Please enter manually.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const userData = {
        username: formData.username,
        email: formData.email,
        passwordHash: formData.passwordHash,
        phone: formData.phone,
        roles: [formData.role],
        location: formData.latitude && formData.longitude ? {
          type: "Point",
          coordinates: [parseFloat(formData.longitude), parseFloat(formData.latitude)]
        } : null,
        profile: {
          fullName: formData.fullName
        },
        preferences: {
          radiusKm: parseFloat(formData.radiusKm)
        }
      };

      await register(userData);
      nav("/");
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed. Please try again.");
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
              <p className="lead mb-4">Join Your Local Marketplace</p>
            </div>
            <div className="border-top border-white pt-4">
              <h5 className="mb-3">Start Your Journey</h5>
              <p className="small opacity-75">
                Create your account to start buying from local vendors or 
                become a seller and reach customers in your neighborhood.
              </p>
            </div>
          </div>
        </MDBCol>

        {/* Right Side - Registration Form */}
        <MDBCol md="6" className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
          <div className="w-100" style={{ maxWidth: "500px" }}>
            <div className="text-center mb-4">
              <h2 className="fw-bold text-primary mb-2">Create Account</h2>
              <p className="text-muted">Join HyperLocal Marketplace today</p>
            </div>

            <MDBCard className="shadow-sm border-0">
              <MDBCardBody className="p-4">
                {error && (
                  <div className="alert alert-danger d-flex align-items-center" role="alert">
                    <i className="fas fa-exclamation-triangle me-2"></i>
                    <div>{error}</div>
                  </div>
                )}

                <form onSubmit={submit}>
                  {/* Personal Information */}
                  <div className="mb-3">
                    <h6 className="text-muted mb-3">Personal Information</h6>
                    <MDBRow>
                      <MDBCol md="6">
                        <MDBInput
                          label="Full Name *"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                          className="mb-3"
                        />
                      </MDBCol>
                      <MDBCol md="6">
                        <MDBInput
                          label="Username *"
                          name="username"
                          value={formData.username}
                          onChange={handleChange}
                          required
                          className="mb-3"
                        />
                      </MDBCol>
                    </MDBRow>
                    
                    <MDBInput
                      label="Email Address *"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mb-3"
                    />

                    <MDBInput
                      label="Phone Number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mb-3"
                    />

                    <MDBInput
                      label="Password *"
                      type="password"
                      name="passwordHash"
                      value={formData.passwordHash}
                      onChange={handleChange}
                      required
                      className="mb-3"
                    />
                  </div>

                  {/* Account Type */}
                  <div className="mb-3">
                    <h6 className="text-muted mb-3">Account Type</h6>
                    <div className="d-flex gap-4">
                      <MDBRadio 
                        name="role" 
                        id="buyer" 
                        value="BUYER" 
                        label="Buyer" 
                        checked={formData.role === "BUYER"}
                        onChange={handleChange}
                        inline
                      />
                      <MDBRadio 
                        name="role" 
                        id="vendor" 
                        value="VENDOR" 
                        label="Vendor" 
                        checked={formData.role === "VENDOR"}
                        onChange={handleChange}
                        inline
                      />
                    </div>
                  </div>

                  {/* Location Information */}
                  <div className="mb-4">
                    <h6 className="text-muted mb-3">Location Settings</h6>
                    
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-muted">Search Radius</span>
                      <span className="fw-bold">{formData.radiusKm} km</span>
                    </div>
                    <input
                      type="range"
                      className="form-range mb-3"
                      name="radiusKm"
                      min="1"
                      max="50"
                      step="1"
                      value={formData.radiusKm}
                      onChange={handleChange}
                    />

                    <div className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="text-muted">Your Location (Optional)</span>
                        <MDBBtn 
                          size="sm" 
                          color="outline-primary" 
                          type="button"
                          onClick={getCurrentLocation}
                        >
                          Use Current Location
                        </MDBBtn>
                      </div>
                      <MDBRow>
                        <MDBCol>
                          <MDBInput
                            label="Latitude"
                            name="latitude"
                            value={formData.latitude}
                            onChange={handleChange}
                            type="number"
                            step="any"
                          />
                        </MDBCol>
                        <MDBCol>
                          <MDBInput
                            label="Longitude"
                            name="longitude"
                            value={formData.longitude}
                            onChange={handleChange}
                            type="number"
                            step="any"
                          />
                        </MDBCol>
                      </MDBRow>
                      <small className="text-muted">
                        Your location helps us show you relevant local listings
                      </small>
                    </div>
                  </div>

                  <MDBBtn 
                    type="submit" 
                    block 
                    size="lg" 
                    className="rounded-3 py-3 fw-bold mb-3"
                    disabled={isLoading}
                    style={{ backgroundColor: '#1976d2', border: 'none' }}
                  >
                    {isLoading ? (
                      <>
                        <div className="spinner-border spinner-border-sm me-2" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        Creating Account...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </MDBBtn>
                </form>

                <div className="text-center">
                  <p className="text-muted mb-0">
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary text-decoration-none fw-bold">
                      Sign In
                    </Link>
                  </p>
                </div>

                <div className="text-center mt-3 pt-3 border-top">
                  <small className="text-muted">
                    By creating an account, you agree to our Terms of Service and Privacy Policy
                  </small>
                </div>
              </MDBCardBody>
            </MDBCard>

            <div className="text-center mt-3">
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