import React from 'react';
import './Resume.css';

function Resume() {
  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "New Jersey Institute of Technology (NJIT)",
      year: "2022-2026",
      gpa: "3.6/4.0"
    },
    {
      degree: "High School Diploma",
      school: "Garfield High School",
      year: "2018-2022",
      gpa: "3.9/4.0"
    }
  ];

  const experience = [
    {
      title: "Software Engineer Intern: ADP Ventures",
      company: "ADP",
      period: "June 2025 - August 2025",
      responsibilities: [
        "Built full-stack, end-to-end web application pages for a new ADP product using NestJS (backend) and React Router with TypeScript (frontend).",
        "Collaborated with the marketing team to implement web page designs, ensure visual consistency, and co-design reusable UI components",
        "Designed and managed database interactions using DBeaver to support data storage and retrieval for ADP’s new product, ensuring smooth application functionality and quick data access.",
        "Worked with engineers to integrate AI functionality, through prompt engineering and custom API routes, to deliver personalized user experiences and enhance product interactivity.",
        "Communicated with the sales and user experience teams weekly to implement recommended changes to the product, stemming from pilot testing research and investor feedback."
      ]
    },
    {
      title: "Desk Operator/Secretary",
      company: "Best Builder Construction Group",
      period: "September 2024- May 2025",
      responsibilities: [
        "Acted as the primary point of contact for clients, addressing inquiries, providing updates on project progress, and scheduling projects.",
        "Researched and contacted numerous subcontractors and other industry professionals to receive quotes and estimates to improve margins on projects.",
        "Created estimates, bills, and invoices to be sent to clients on a weekly basis."
      ]
    }
  ];

  const skills = {
    "Technical": [
      "Python", "Java", "JavaScript", "TypeScript",
      "NestJS", "React Router", "Tailwind CSS",
      "C", "C++", "SQL", "DBeaver",
      "Bitbucket", "Microsoft Office"
    ],
    "Languages": ["English (Fluent)", "Albanian (Fluent)"],
    "Soft Skills": [
      "Collaboration", "Communication", "Problem Solving",
      "Time Management", "Flexibility", "Organization"
    ]
  };

  return (
    <section id="resume" className="resume-section">
      <div className="resume-container">
        <h2 className="resume-title">Resume</h2>
        
        <div className="resume-content">
          {/* Education Section */}
          <div className="resume-block">
            <h3 className="section-title">Education</h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{edu.degree}</h4>
                    <p className="item-subtitle">{edu.school}</p>
                    <div className="item-details">
                      <span className="item-period">{edu.year}</span>
                      <span className="item-gpa">GPA: {edu.gpa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div className="resume-block">
            <h3 className="section-title">Experience</h3>
            <div className="timeline">
              {experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{exp.title}</h4>
                    <p className="item-subtitle">{exp.company} ({exp.period})</p>
                    <ul className="responsibilities">
                      {exp.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="resume-block">
            <h3 className="section-title">Skills</h3>
            <div className="skills-categories">
              {Object.entries(skills).map(([category, skillList], index) => (
                <div key={index} className="skill-category">
                  <h4 className="category-title">{category}</h4>
                  <div className="skill-list">
                    {skillList.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-item">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;