import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "https://img.freepik.com/free-vector/banking-systems-icons-isometric-composition_1284-14863.jpg?semt=ais_hybrid&w=740&q=80", // put a URL or import later
          title: "Bank Project",
          description: "Designed and implemented a relational database schema to model core banking operations and populated the database with realistic sample data and developed complex SQL queries for reporting. Additionally, applied normalization and indexing techniques to improve query performance.",
          technologies: ["MySQL", "React", "NestJS", "SQL Queries"],
          liveUrl: "",
          codeUrl: ""
        },
        {
          project_image: "https://media.istockphoto.com/id/1434154110/vector/reminder-yellow-note-circled.jpg?s=612x612&w=0&k=20&c=2mfjGFRNi7htNGB47t3fzlfg5mCGLQSfUXMoWBogWL0=",
          title: "Reminders App",
          description: "An interactive reminders web app built with JavaScript and React. Users are able to add, edit, delete different reminders.",
          technologies: ["React", "JavaScript", "CSS", "HTML"],
          liveUrl: "https://github.com/nikoletasino/Reminders-App.git",
          codeUrl: "https://github.com/nikoletasino/Reminders-App.git"
        },
        {
          project_image: "https://media.wired.com/photos/59264baf7034dc5f91beaf03/3:2/w_2560%2Cc_limit/DroneTA_GettyImages-599365398.jpg",
          title: "High Velocity",
          description:
            "An e-commerce website for a fictional drone-selling company, designed for smooth user experience and product browsing.",
          technologies: ["HTML", "CSS", "E-commerce", "UI Design"],
          liveUrl: "https://highervelocity.company.site/",
          codeUrl:""
        },
      ]
    };
  }

  renderImage = (src) => {
    if (src && src.trim().length > 0) {
      return <img className="projectCard__image" src={src} alt="Project" />;
    }
    return <div className="projectCard__image placeholder">Project Image</div>;
  }

  render() {
    const { projects } = this.state;

    return (
      <section className="portfolio-section">
        <header className="portfolio-header">
          <h2 className="portfolio-title">My Portfolio</h2>
          <span className="portfolio-underline" />
        </header>

        <div className="portfolio-grid">
          {projects.map((p, i) => (
            <article key={i} className="projectCard">
              {this.renderImage(p.project_image)}

              <div className="projectCard__body">
                <h3 className="projectCard__title">{p.title}</h3>
                <p className="projectCard__desc">{p.description}</p>

                <ul className="projectCard__tech">
                  {p.technologies.map((t, idx) => <li key={idx}>{t}</li>)}
                </ul>

                <div className="projectCard__actions">
                  {p.liveUrl?.trim() ? (
                    <a
                      className="btn btn--primary"
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo
                    </a>
                  ) : null}

                  {p.codeUrl?.trim() ? (
                    <a
                      className="btn btn--ghost"
                      href={p.codeUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Code
                    </a>
                  ) : null}
                </div>

              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }
}

export default Portfolio;
