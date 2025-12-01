import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Button } from 'react-bootstrap';

const Subscription = () => {
  return (
    <Container>
      <h1>Subscription Management</h1>
      <div className="d-flex mb-3">
        <Link to="/allmember">
          <Button variant="primary" className="me-2">All Members</Button>
        </Link>
        <Link to="/addmember">
          <Button variant="success">Add Member</Button>
        </Link>
      </div>
    </Container>
  );
};

export default Subscription;
