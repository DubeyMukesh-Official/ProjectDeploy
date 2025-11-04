import React from "react";
import "../App.css";

function Skills() {
  return (
    <section className="skills">
      <h2>My Skills</h2>
      <img
        src="/Images/Skills.png"
        alt="Skills"
        className="skills-img"
        loading="lazy"   // 👈 Lazy load added
      />
      <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React.js</li>
      </ul>
    </section>
  );
}

export default Skills;
