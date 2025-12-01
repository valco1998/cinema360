import React from 'react';
import { Container, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <Container className="text-center my-5">
      <Card className="p-5 shadow-sm">
        <h1 className="display-4 mb-4">Welcome to My Project 🎬</h1>
        <p className="lead mb-4">
          Discover movies, manage subscriptions, and become a part of our amazing community.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Button as={Link} to="/signup" variant="primary" size="lg">
            Signup
          </Button>
          <Button as={Link} to="/login" variant="outline-primary" size="lg">
            Login
          </Button>
        </div>
      </Card>
    </Container>
  );
};

export default LandingPage;
