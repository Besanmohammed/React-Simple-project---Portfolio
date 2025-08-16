import { useState } from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Emoje1 from './emoje1.png';

function HomeNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <Navbar className='Nav-bg' data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#port" className="fw-bold">My Portfolio</Navbar.Brand>
          <i
            className={`bx bx-menu ${menuOpen ? "bx-x" : ""}`}
            id="menu-icon"
            onClick={toggleMenu}
          ></i>
          <Nav className={`ms-auto my-nav ${menuOpen ? "active" : ""}`}>
            <Nav.Link href="#home" onClick={closeMenu}>Home</Nav.Link>
            <Nav.Link href="#experience" onClick={closeMenu}>Experiences</Nav.Link>
            <Nav.Link href="#education" onClick={closeMenu}>Education</Nav.Link>
            <Nav.Link href="#services" onClick={closeMenu}>Services</Nav.Link>
            <Nav.Link href="#skills" onClick={closeMenu}>Skills</Nav.Link>
            <Nav.Link href="#project" onClick={closeMenu}>Projects</Nav.Link>
            <Nav.Link href="#testimonials " onClick={closeMenu}>Testimonials </Nav.Link>
            <Nav.Link href="#contact" onClick={closeMenu}>Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <section className="home" id="home">
        <div className="container-home">
          <h3>Hello, I'm a</h3>
          <h1>Besan Abujraiban</h1>
          <h3>And I'm a</h3>
          <p>
            <span style={{ color: "rgba(27, 21, 21, 1)" }}>Web developer</span> interested in developing modern websites and responsive designs. I have extensive experience in front-end technologies such as HTML, CSS, and JavaScript, and I am actively developing my back-end development skills.
          </p>

          <div className="social">
            <a href="https://www.facebook.com/share/1G12dL2ppC/" target="_blank" rel="noopener noreferrer"><i className='bx bxl-facebook-circle'></i></a>
            <a href="https://github.com/Besanmohammed" target="_blank" rel="noopener noreferrer"><i className='bx bxl-github'></i></a>
            <a href="https://www.linkedin.com/in/besan-mohammed-abu-jraiban-016aa52b2/" target="_blank" rel="noopener noreferrer"><i className='bx bxl-linkedin-square'></i></a>
          </div>
        </div>

        <div className="img">
          <img src={Emoje1} alt="emoji" />
        </div>
      </section>
    </>
  );
}

export default HomeNav;
