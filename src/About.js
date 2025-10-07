import { Component } from 'react';
import './About.css';
import myPhoto from './assets/nikoleta.jpg';


class About extends Component {
  render() {
    return (
      <div className="about-section">
        <div className="about-container">
          {/* Left: Photo placeholder */}
          <img className="about-photo" src={myPhoto} alt="Nikoleta Sino" />


          {/* Right: Text content */}
          <div className="about-content">
            <h1>About Me</h1>
            <p>
              Hello! I’m a CS student at NJIT who loves building clean, user-centered web apps.
              Recently, I interned at ADP Ventures where I shipped full-stack pages in
              <strong> NestJS</strong> and <strong>React Router (TypeScript)</strong>, integrated AI features,
              and collaborated cross-functionally with marketing, sales, and UX.
            </p>
            <p>
              I also have hands-on experience coordinating operations at Best Builder Construction Group,
              where I handled client communication, scheduling, and vendor quotes.
              I enjoy bridging functionality with aesthetics, and turning feedback into shippable improvements.
            </p>

            <h2>Skills &amp; Technologies</h2>
            <div className="skills">
              <span>TypeScript</span>
              <span>React Router</span>
              <span>NestJS</span>
              <span>SQL</span>
              <span>C / C++</span>
              <span>Tailwind CSS</span>
              <span>DBeaver</span>
              <span>Bitbucket</span>
              <span>Python</span>
              <span>Java</span>
              <span>Python</span>
              <span>JavaScript</span>
              <span>Postman</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default About;
