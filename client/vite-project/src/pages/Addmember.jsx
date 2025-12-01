import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import { addMember } from '../redux/action';

const AddMember = () => {
  const [memberData, setMemberData] = useState({
    fullname: '',
    email: '',
    city: ''
  });

  const dispatch = useDispatch();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setMemberData({
      ...memberData,
      [name]: value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(addMember(memberData)).then((newMember) => {
      // Save to localStorage
      const savedMembers = JSON.parse(localStorage.getItem('members')) || [];
      savedMembers.push(newMember);
      localStorage.setItem('members', JSON.stringify(savedMembers));
      setMemberData({
        fullname: '',
        email: '',
        city: ''
      });
    });
  };

  return (
    <Container className="py-5">
      <h1 className="mb-4">Add Member</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group as={Col} controlId="formGridFullname">
          <Form.Label>Full Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter full name"
            name="fullname"
            value={memberData.fullname || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            name="email"
            value={memberData.email || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group as={Col} controlId="formGridCity">
          <Form.Label>City</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter city"
            name="city"
            value={memberData.city || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Add Member
        </Button>
      </Form>
    </Container>
  );
};

export default AddMember;
