import React, { Component } from "react";
import "./About.css";

class About extends Component {
  render() {
    const name = "Cade Bullen";
    const bio =
      "I am an aspiring software engineer with a passion for web development but I also hold experience in backend development, and I am currently learning about mobile development. Aside from this I am a huge gamer, photographer & traveler. I love to explore new places and capture the moments and experiences throughout my life as I travel and do simple things. I am always looking for new knowledge of the world so you may sometimes find me reading or watching shows about history, science, or technology. I also watch anime :)";
    const photo = "profile2.jpeg";
    const skills = [
      "Java",
      "C/C++",
      "Python",
      "TypeScript",
      "JavaScript",
      "React",
      "Node.js",
    ];

    return (
      <div className="about-section">
        <h2 className="about-title">About Me</h2>
        <h3 className="name-subtitle">{name}</h3>
        <div className="about-content">
          <div className="photo-container">
            <img src={photo} alt="Profile" className="profile-photo" />
          </div>
          <div className="text-container">
            <p className="bio-text">{bio}</p>
            <div className="skills-section">
              <h4 className="skills-title">Skills & Technologies</h4>
              <div className="skills-list">
                {skills.map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default About;
