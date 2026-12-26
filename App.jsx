
import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>Nasee<span>.</span></h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="#education">Education</a>
        </div>
      </nav>

     
<section id="home" className="hero-section">
  <div className="hero-content">
    <p className="welcome">HELLO, WELCOME TO MY PORTFOLIO</p>

    <h1>
      Hi, I'm <span>Naseemabee M</span>
    </h1>

    <h2>Python Full Stack Developer</h2>

    <p className="hero-description">
      I build responsive web applications using
      Python, Django, React.js and MySQL.
      I enjoy learning new technologies and
      creating useful web solutions.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="btn">Explore My Work</a>

      <a href="/Naseemabee-Resume.pdf"
        download="Naseemabee-Resume.pdf"
        className="btn secondary-btn">
        Download Resume
      </a>

      <a href="#contact" className="btn secondary-btn">
        Contact Me
      </a>
    </div>
  </div>

  <div
  className="hero-image"
  onMouseMove={(e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 20;
    const rotateX = (0.5 - (y / rect.height)) * 20;

    e.currentTarget.querySelector("img").style.transform =
      `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }}
  onMouseLeave={(e) => {
    e.currentTarget.querySelector("img").style.transform =
      "perspective(800px) rotateX(0deg) rotateY(0deg)";
  }}
>
  <div className="image-glow">
    <img src="/N-pic.png" alt="Naseemabee M" />
  </div>
</div>
</section>
 



      <section id="about">
  <h2>About Me</h2>

  <div className="about-content">
    

    <div>
      <p className="about-label">GET TO KNOW ME</p>

      <h3>I'm Naseemabee M</h3>
      <h4>Python Full Stack Developer</h4>

      <p>
        Python Full-Stack Developer with hands-on experience in developing 
        web applications using Python, Django, React.js, JavaScript, and MySQL. 
        Skilled in creating responsive frontend interfaces, developing and 
        testing REST APIs, implementing CRUD operations, and managing relational
        databases. Strong problem-solving and debugging abilities, with practical 
        experience integrating frontend, backend, APIs, and databases to build 
        real-world full-stack applications
      </p>

      
    </div>
  </div>
</section>

     <section id="skills">
  <h2>My Skills</h2>

  <div className="skills-container">
    <div className="skill-card">
      <h3>Languages</h3>
      <ul>
        <li>Python</li>
        <li>JavaScript</li>
        <li>SQL</li>
      </ul>
      </div>
    <div className="skill-card">
      <h3>Frontend</h3>
      <ul>
        <li>React.js</li>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>Bootsramp</li>
      </ul>
      </div>
      <div className="skill-card">
      <h3>Backend</h3>
      <ul>
        <li>Django</li>
        <li>Django REST Framework</li>
        <li>RESTFul APIs</li>
      </ul>
      </div>
      <div className="skill-card">
      <h3>Database</h3>
      <ul>
        <li>MySQL</li> 
      </ul>
      </div>
      <div className="skill-card">
      <h3>Tools</h3>
      <ul>
        <li>Git</li>
        <li>GitHub</li>
        <li>Vs Code</li>
        <li>PyCharm</li>
        <li>Postman</li>
      </ul>
      </div>
      <div className="skill-card">
      <h3>AI Tools</h3>
      <ul>
        <li>ChatGPT</li>
        <li>Gemini</li>  
      </ul>
      </div>
      <div className="skill-card">
      <h3>Core</h3>
      <ul>
        <li>DSA</li>
        <li>OOPS</li>
        <li>DBMS</li>
      </ul>
      </div>
  </div>
</section>

<section id="education">
  <h2>Education</h2>

  <div className="project-card">
    <h3>B.Sc</h3>
    <p>Arcot Sri Mahaalakshmi Women's College</p>
    <span>2026 | 87%</span>
  </div>
</section>

      <section id="projects">
  <h2>My Projects</h2>

  <div className="projects-container">
    <div className="project-card">
      <h3>Hospital Management System</h3>
      <p>A web application to manage hospital activities and patient records.</p>
      <span>Python | Django | MySQL</span>
      
      <a
  href="https://github.com/naseemabeemuhammed-bit/Hospital-Management-System"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View on GitHub
</a>
    </div>

    <div className="project-card">
      <h3>Cab Booking System</h3>
      <p>A system designed to manage cab bookings and customer details.</p>
      <span>Python | Django</span>
      <a
  href="https://github.com/naseemabeemuhammed-bit/Cab-Booking-"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View on GitHub
</a>
    </div>

    <div className="project-card">
      <h3>Food Delivery System</h3>
      <p>A web application for managing food orders and delivery details.</p>
      <span>Python | Django</span>
      <a
  href="https://github.com/naseemabeemuhammed-bit/Food-Delivery-System"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View on GitHub
</a>
    </div>

    <div className="project-card">
      <h3>Quiz Master</h3>
      <p>A simple quiz application with multiple questions and answers.</p>
      <span>HTML | CSS | JavaScript</span>
      <a
  href="https://github.com/naseemabeemuhammed-bit/Quiz-Master"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View on GitHub
</a>
    </div>
  </div>
</section>

      <section id="contact">
  <h2>Contact Me</h2>

  <div className="contact-content">
    <p>I'm interested in learning and building new projects.</p>

    <p>
      Email:
      <a href="mailto:naseemabeemuhammed@gmail.com">
        naseemabeemuhammed@gmail.com
      </a>
    </p>

    <p>
  GitHub:
  <a
    href="https://github.com/naseemabeemuhammed-bit"
    target="_blank"
    rel="noreferrer"
  >
    My GitHub Profile
  </a>
</p>

    <p>
  LinkedIn:
  <a
    href="https://www.linkedin.com/in/naseemabee-m/"
    target="_blank"
    rel="noreferrer"
  >
    My LinkedIn Profile
  </a>
</p>
  </div>
  
</section>
<footer className="footer">
  <p>© 2026 Naseemabee M. All Rights Reserved.</p>
  <p>Designed and Developed by Nasee ❤️</p>
</footer>
    </div>
  )
}

export default App