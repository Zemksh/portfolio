import { useState, useEffect } from "react";
import './Card.css';
import './App.css';
import { Card, Container } from "react-bootstrap";
import { Navbar, Nav } from "react-bootstrap";
import meImage from './assets/me.jpeg';
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import lazyNotesCard from "./assets/lazynotes.png";
import FertigCard from "./assets/fertig.png";
import { Ascii } from "ascii.rest/react";
import { bigText } from "ascii.rest/pieces";

// Remove the banner's shared left margin without changing the letter shapes.
const leftAlignedBigText = {
  ...bigText,
  default: (options) => {
    const frame = bigText.default(options);
    const lines = frame(0).split('\n');
    const leftMargin = Math.min(
      ...lines.filter((line) => line.trim()).map((line) => line.search(/\S/))
    );
    return (time, context) => frame(time, context)
      .split('\n')
      .map((line) => line.slice(Number.isFinite(leftMargin) ? leftMargin : 0))
      .join('\n');
  },
};

const App = ()=>{
  const [activeSection, setActiveSection] = useState('Hero');

  useEffect(() => {
    const navbar = document.getElementById('Navbar');
    // Read the actual navigation targets so paths follow the existing sections.
    const sections = [...navbar.querySelectorAll('a[href^="#"]')]
      .map((link) => document.getElementById(link.hash.slice(1)))
      .filter(Boolean);
    let pendingFrame = 0;

    const updateSection = () => {
      pendingFrame = 0;
      const readingLine = navbar.getBoundingClientRect().bottom + 32;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= readingLine) current = section;
      }
      // A short final section may never reach the top of the viewport.
      const pageHeight = document.documentElement.scrollHeight;
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= pageHeight - 2) {
        current = sections.at(-1);
      }
      if (current) setActiveSection(current.id);
    };
    const scheduleUpdate = () => {
      if (!pendingFrame) pendingFrame = requestAnimationFrame(updateSection);
    };

    updateSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    sections.forEach((section) => observer.observe(section));
    return () => {
      cancelAnimationFrame(pendingFrame);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, []);

  return(
    <>
      <div id = "Navbar">
        <Navbar expand="lg" fixed = "top">
          <Container fluid>
            <Navbar.Brand href="#Hero" aria-label="Back to home">
              <b>~/zem/{activeSection === 'Hero' ? '' : activeSection}</b>
              <span className="terminal-cursor" aria-hidden="true" />
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          ></Nav>
            <Nav.Link href="#about">about</Nav.Link>
            <Nav.Link href="#projects">projects</Nav.Link>
            <Nav.Link href="#experiments">experiments</Nav.Link>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
      <div id = "Hero">
        <Ascii piece={leftAlignedBigText} options={{"text":"hey"}} />
        <h1><b>I'm <b id="name">Korou Kshetrimayum</b></b></h1>
        <p>A computer science student building
            full-stack products and useful systems.</p>
        <br></br>
        <p>Find me on: </p>
        <br></br>
        <div className="social-links" aria-label="Social media links">
          <a href="https://www.github.com/Zemksh" target="_blank" rel="noreferrer"><FaGithub size={27}></FaGithub></a>
          <a href="https://www.linkedin.com/in/korou-kshetrimayum/" target="_blank" rel="noreferrer"><FaLinkedin size={27}></FaLinkedin></a>
          <a href="https://www.instagram.com/korou.ksh/" target="_blank" rel="noreferrer"><FaInstagram size={27}></FaInstagram></a>
        </div>
      </div>   

      <div id = "about">
        <h2>About </h2>
        <hr></hr>
        <div className="about-content">
          <div className="about-copy">
            <p>I'm a 3rd year student at Manipal Institute of Technology and a co-founding member and backend developer of <b><a href="https://fertig-flax.vercel.app/" id="fertig-tag" target="_blank" rel="noreferrer">Fertig</a></b>.</p>
            <p>Usually I like to make cool projects when i'm bored. :P</p>
            <p>Technologies I've been working with recently:</p>
            <ul>
              <li>React.js</li>
              <li>Javascript ES6+</li>
              <li>Python</li>
              <li>Node.js</li>
            </ul>
            <p>In my free time, I'm reading web novels, hitting the gym or out with my friends.</p>
          </div>
          <img src={meImage} id="me-about" alt="Korou Kshetrimayum" />
        </div>
      </div> 

      <div id = "projects">
        <h2>Projects</h2><hr></hr>
        <div className="project-grid">
        <Card>
          <Card.Title>Fertig</Card.Title>
          <Card.Img
            variant="top"
            src={FertigCard}
            alt="Fertig project preview"
            className="card-image"
          />
          <Card.Body>A learning platform for MAHE students</Card.Body>
          <Card.Link className="github-link" href="https://fertig-flax.vercel.app/" target="_blank" rel="noreferrer" aria-label="Open Fertig project">
            <FaGithub size={27} />
          </Card.Link>
        </Card>
        <Card>
          <Card.Title  >LazyNotes</Card.Title>
          <Card.Img
            variant="top"
            src={lazyNotesCard}
            alt="LazyNotes project preview"
            className="card-image"
          />
          <Card.Body>Submission for HacktoberFest '26. Allows student to voice record their lectures and get personalized notes</Card.Body>
          <Card.Link className="github-link" href="https://github.com/Zemksh/lazynotes" target="_blank" rel="noreferrer" aria-label="Open LazyNotes project on GitHub">
            <FaGithub size={27} />
          </Card.Link>
        </Card>
        </div>
      </div>

      <div id = "experiments">
        <h2>Experiments</h2>
        <hr></hr>
        <ul>
          <li>Rebuilding my portfolio from scratch using react and bootstrap</li>
          <li>Trying to get a high cf rank in 24 hrs video 👀</li>
        </ul>
      </div>
    </>
  );
}

export default App;
