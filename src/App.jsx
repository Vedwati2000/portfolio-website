import 'bootstrap/dist/css/bootstrap.min.css';
import myImage from './assets/myImage.png';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Certificate from './components/Cerificate';
import ProjectSection from './components/ProjectSection';
import Hobby from './components/Hobby';

import './App.css'

function App() {
  return (
    <div>
    
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">My Portfolio</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
              <li className="nav-item"><a className="nav-link" href="#certificates">Certificates</a></li>
              <li className="nav-item"><a className="nav-link" href="#hobbies">Hobbies</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

     
      <section id="home" className="bg-light text-center py-5 d-flex flex-column flex-md-row justify-content-center align-items-center ">
        <div className="container">
          <h1 className="fw-bold display-5">Hi, I'm Vedwati Pradhan</h1>
          <h3>Frontend developer</h3>
          <p className="lead text-muted mt-3">
            A passionate web developer who loves building modern, responsive websites.
          </p>
        </div>
        <div>
          <img
            src={myImage}
            alt="Profile"
            className="img-fluid shadow-lg m-4"
            style={{ maxWidth: "250px", height: "auto" }}
          />
        </div>
      </section>


      <section id="about">
        <AboutSection />
      </section>

      <section id="projects" className="bg-light">
        <ProjectSection />
      </section>


      <section id="certificates">
        <Certificate />
      </section>

      <section id="hobbies" className="bg-light">
        <Hobby />
      </section>


      <section id="contact">
        <ContactSection />
      </section>


      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">
          © {new Date().getFullYear()} [Your Name]. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;

