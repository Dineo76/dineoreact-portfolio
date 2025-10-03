// App.jsx
import './App.scss';
import "./styles/main.scss";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // needed for scrollspy
import Dropdown from 'react-bootstrap/Dropdown';
import NavItem from 'react-bootstrap/NavItem';
import NavLink from 'react-bootstrap/NavLink';
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import "bootstrap-icons/font/bootstrap-icons.css";




function App() {
  return (
    <>
      {/* Navbar with Scrollspy */}
      <nav
      
        id="navbar-example"
        className="navbar navbar-expand-lg navbar-light bg-light px-3 sticky-top"
      >
        
        <Dropdown as={NavItem}>
          <Dropdown.Toggle as={NavLink} className="btn2">
            {/* Menu ⬇️ */} <i class="bi bi-three-dots-vertical"></i>
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item href="#home">Home</Dropdown.Item>
            <Dropdown.Item href="#about">About</Dropdown.Item>
            <Dropdown.Item href="#projects">Projects</Dropdown.Item>
            <Dropdown.Item href="#contact">Contacts</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </nav>

      {/* Wrapper with Scrollspy enabled */}
      <div
        data-bs-spy="scroll"
        data-bs-target="#navbar-example"
        data-bs-offset="0"
        className="scrollspy-example"
        tabIndex="0"
        style={{ position: "relative", height: "100vh", overflowY: "scroll" }}
      >
        {/* Hero Section */}
        <section className="hero text-center bg-light p-5" id="home">
          <img
            src="https://images.pexels.com/photos/32000099/pexels-photo-32000099.jpeg"
            className="rounded-circle shadow mb-3"
            width={290}
            height={290}
            alt="profile"
          />
          <h1 className="fw-bold">Hello, I'm Dineo</h1>
          <p className="text-muted">Aspiring Developer | Designer | Creator</p>
          <a href="#projects" className="btn btn-primary">View My Work</a>
        </section>

        {/* About Section */}
        <section className="about container py-5" id="about">
          <h2>About me</h2>
          <p>
            I'm a beginner React developer learning to build awesome apps with
            modern tools.
          </p>
        </section>

        {/* Projects Section */}
        <section className="projects container py-5" id="projects">
          <h2>Projects</h2>
          <CardGroup>
            <Card className="m-3 shadow project-card">
              <Card.Img
                variant="top"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpR1dNvDaIXqiMA-dCdByB3-yeng-06ZtCxA&s"
              />
              <Card.Body>
                <Card.Title>Chatbot Project</Card.Title>
                <Card.Text>
                A chatbot application using JavaScript and HTML is a web-based conversational interface built with front-end technologies. HTML provides the structure, defining the chat window, message container, and input form. JavaScript supplies the logic for handling user input and generating responses, allowing for interactive, real-time conversations within the browser. 
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">©️Chatbot Project 2025</small>
              </Card.Footer>
            </Card>

            <Card className="m-3 shadow project-card">
              <Card.Img
                variant="top"
                src="data:image/jpeg;base64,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"
              />
              <Card.Body>
                <Card.Title>Coffee Project</Card.Title>
                <Card.Text>
                A coffee app is a mobile application that enhances the ordering, purchasing, and loyalty experience for customers at coffee shops. These apps streamline operations and increase sales by allowing users to browse menus, customize orders, and pay in advance, often with contactless options. 
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">©️Coffee Project 2025</small>
              </Card.Footer>
            </Card>

            <Card className="m-3 shadow project-card">
              <Card.Img
                variant="top"
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCk35NaIBBJSu26utAedDmLM8yfbvkFAteUg&s"
              />
              <Card.Body>
                <Card.Title>CV Project</Card.Title>
                <Card.Text>
                A CV (curriculum vitae) app is a resume builder tool that allows users to quickly and easily create, format, and manage professional resumes and cover letters. The app guides users through a step-by-step process of filling in their personal, educational, and employment information, which it then uses to generate a polished document. 
                </Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">©️CV Project 2025</small>
              </Card.Footer>
            </Card>
          </CardGroup>
        </section>

        {/* Contact Section */}
        <section className="contact container py-5" id="contact">
          <h2>Contacts</h2>
          <p>
            Email me at{" "}
            <a href="mailto:dineomakofane2@gmail.com">
              dineomakofane2@gmail.com
            </a>
          </p>
        </section>
      </div>
    </>
  );
}

export default App;
