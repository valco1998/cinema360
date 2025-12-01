import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Routes, Route, Link } from 'react-router-dom';
import { Container, Navbar, Nav } from 'react-bootstrap';

import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import AddMovie from './pages/Addmovie';
import Subscription from './pages/Subscription';
import Addmember from './pages/Addmember';
import Allmember from './pages/Allmember';
import Moviedata from './pages/Moviedata';
import MemberDetails from './pages/MemberDetails';
import LandingPage from './pages/LandingPage';
import SeriesPage from './pages/Dpage'; // ✅ ייבוא נכון

const App = () => {
  return (
    <div>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/">My Project</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/home">Home</Nav.Link>
              <Nav.Link as={Link} to="/addmovie">Add Movie</Nav.Link>
              <Nav.Link as={Link} to="/subscription">Subscription</Nav.Link>
              <Nav.Link as={Link} to="/signup">Signup</Nav.Link>
              <Nav.Link as={Link} to="/login">Login</Nav.Link>
              <Nav.Link as={Link} to="/allmember">All Members</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/addmovie" element={<AddMovie />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/addmember" element={<Addmember />} />
          <Route path="/allmember" element={<Allmember />} />
          <Route path="/movies/:movieId" element={<Moviedata />} />
          <Route path="/member/:memberId" element={<MemberDetails />} />
          <Route path="/series/:slug" element={<SeriesPage />} /> {/* ✅ עמוד דינמי לפי slug */}
        </Routes>
      </Container>
    </div>
  );
};

export default App;