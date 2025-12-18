import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { 
  LocationOn, 
  FlashOn, 
  TrendingUp, 
  Security, 
  LocalOffer,
  People 
} from "@mui/icons-material";

export default function Home() {
  const features = [
    {
      icon: <FlashOn sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Real-Time Bidding",
      description: "Compete in live auctions with instant bid updates and notifications"
    },
    {
      icon: <LocationOn sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "HyperLocal Focus",
      description: "Discover items from vendors within your local community"
    },
    {
      icon: <Security sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Secure Transactions",
      description: "Safe payments with verified vendors and buyer protection"
    },
    {
      icon: <TrendingUp sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Live Updates",
      description: "Real-time notifications for bids, outbids, and auction endings"
    },
    {
      icon: <LocalOffer sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Best Deals",
      description: "Get great prices through competitive bidding or instant buy"
    },
    {
      icon: <People sx={{ fontSize: 50, color: "#1976d2" }} />,
      title: "Community Driven",
      description: "Connect with local buyers and sellers in your area"
    }
  ];

  const sampleListings = [
    {
      id: 1,
      title: "Fresh Organic Vegetables",
      price: 299,
      isAuction: true,
      minBid: 250,
      location: "2km away",
      watchers: 15
    },
    {
      id: 2,
      title: "Handmade Wooden Furniture",
      price: 4500,
      isAuction: false,
      location: "5km away",
      watchers: 8
    },
    {
      id: 3,
      title: "Vintage Camera Collection",
      price: 1200,
      isAuction: true,
      minBid: 1000,
      location: "3km away",
      watchers: 22
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Discover Local Treasures
              </h1>
              <p className="lead mb-4">
                Buy, bid, and connect with local vendors in your neighborhood. 
                Real-time auctions for unique items and services right next door.
              </p>
              <div className="hero-buttons">
                <Link to="/register">
                  <Button variant="light" size="lg" className="me-3">
                    Get Started Free
                  </Button>
                </Link>
                <Link to="/listings">
                  <Button variant="outline-light" size="lg">
                    Browse Listings
                  </Button>
                </Link>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <div className="hero-graphic">
                <LocationOn sx={{ fontSize: 120, opacity: 0.8 }} />
                <div className="pulse-ring"></div>
                <div className="pulse-ring delay-1"></div>
                <div className="pulse-ring delay-2"></div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="fw-bold mb-3">Why Choose HyperLocal?</h2>
              <p className="text-muted lead">
                Experience the future of local commerce with our unique platform features
              </p>
            </Col>
          </Row>
          <Row>
            {features.map((feature, index) => (
              <Col lg={4} md={6} key={index} className="mb-4">
                <Card className="h-100 border-0 shadow-sm feature-card">
                  <Card.Body className="text-center p-4">
                    <div className="mb-3">{feature.icon}</div>
                    <Card.Title className="h5">{feature.title}</Card.Title>
                    <Card.Text className="text-muted">
                      {feature.description}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Listings */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="fw-bold mb-3">Trending Local Listings</h2>
              <p className="text-muted">
                Check out what's hot in your neighborhood
              </p>
            </Col>
          </Row>
          <Row>
            {sampleListings.map((listing) => (
              <Col lg={4} md={6} key={listing.id} className="mb-4">
                <Card className="h-100 shadow-sm listing-card">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <Card.Title className="h6 flex-grow-1">
                        {listing.title}
                      </Card.Title>
                      {listing.isAuction && (
                        <Badge bg="warning" className="ms-2">
                          <FlashOn fontSize="small" /> Auction
                        </Badge>
                      )}
                    </div>
                    
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="h5 text-primary mb-0">
                        ₹{listing.price}
                      </span>
                      <small className="text-muted">
                        <LocationOn fontSize="small" /> {listing.location}
                      </small>
                    </div>

                    {listing.isAuction && (
                      <div className="mb-2">
                        <small className="text-muted">
                          Min bid: ₹{listing.minBid}
                        </small>
                      </div>
                    )}

                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        <TrendingUp fontSize="small" /> {listing.watchers} watching
                      </small>
                      <Link to="/login">
                        <Button variant="primary" size="sm">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          
          <Row className="mt-4">
            <Col className="text-center">
              <Link to="/listings">
                <Button variant="outline-primary" size="lg">
                  View All Listings
                </Button>
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white">
        <Container>
          <Row className="text-center">
            <Col lg={8} className="mx-auto">
              <h2 className="fw-bold mb-3">Ready to Join Your Local Marketplace?</h2>
              <p className="lead mb-4">
                Thousands of buyers and vendors are already trading in their communities
              </p>
              <div className="cta-buttons">
                <Link to="/register">
                  <Button variant="light" size="lg" className="me-3">
                    Sign Up Free
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline-light" size="lg">
                    I Have an Account
                  </Button>
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}