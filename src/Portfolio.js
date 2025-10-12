import { Component } from "react";
import "./Portfolio.css";

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "",
          title: "AI Resume Builder",
          description:
            "A full-stack web application that utilizes AI to help users create professional resumes and personalize them to the specific jobs they are applying for.",
          technologies: [
            "React",
            "Node.js",
            "Firebase",
            "TypeScript",
            "LaTeX",
            "Gemini API",
          ],
        },
        {
          project_image: "",
          title: "Anime Discussion Website",
          description:
            "A real-time web application where users can discuss various anime series, and provide ratings for other users to see.",
          technologies: ["React", "MongoDB", "Express", "Node.js"],
        },
        {
          project_image: "",
          title: "Weather Dashboard",
          description:
            "A web application that provides current weather information and forecasts for any city using a third-party weather API.",
          technologies: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
        },
        {
          project_image: "",
          title: "Personal Portfolio Website",
          description:
            "A personal portfolio website to showcase my skills, projects, and experiences as a software engineer.",
          technologies: ["HTML", "CSS", "JavaScript"],
        },
      ],
    };
  }

  render() {
    return (
      <div className="portfolio-section">
        <h2 className="portfolio-title">Portfolio</h2>
        <div className="projects-container">
          {this.state.projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image-container">
                {project.project_image ? (
                  <img
                    src={project.project_image}
                    alt={project.title}
                    className="project-image"
                  />
                ) : (
                  <div className="project-image-placeholder">
                    <span className="placeholder-text">Project Image</span>
                  </div>
                )}
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  <h4>Technologies Used:</h4>
                  <ul className="tech-list">
                    {project.technologies.map((tech, techIndex) => (
                      <li key={techIndex} className="tech-item">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="project-buttons">
                  <button className="project-btn demo-btn">Live Demo</button>
                  <button className="project-btn code-btn">View Code</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Portfolio;
