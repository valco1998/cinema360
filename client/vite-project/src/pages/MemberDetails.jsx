import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ListGroup from 'react-bootstrap/ListGroup';
import Container from 'react-bootstrap/Container';

const MemberDetails = () => {
  const { memberId } = useParams();
  const members = useSelector(state => state.members.members);
  const [member, setMember] = useState(null);

  useEffect(() => {
    const foundMember = members.find(m => m._id === memberId);
    setMember(foundMember);
  }, [memberId, members]);

  if (!member) {
    return <div>Loading...</div>;
  }

  return (
    <Container>
      <Card className="mt-4">
        <Card.Header>
          <h2>{member.fullname}</h2>
        </Card.Header>
        <Card.Body>
          <Card.Text><strong>Email:</strong> {member.email}</Card.Text>
          <Card.Text><strong>City:</strong> {member.city}</Card.Text>
          <Card.Title>Watched Movies</Card.Title>
          <ListGroup>
            {(member.watchedMovies || []).map((movie, index) => (
              <ListGroup.Item key={`${movie._id}-${index}`}>
                {movie.title} - {movie.dateWatched}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
        <Card.Footer>
          <Button variant="primary" as={Link} to="/allmember">Back to Members</Button>
        </Card.Footer>
      </Card>
    </Container>
  );
};

export default MemberDetails;
