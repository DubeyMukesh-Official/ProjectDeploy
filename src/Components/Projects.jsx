import React from "react";
import "../App.css";

function Projects() {
  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="project-list">
        <div className="project">
          <img src="/Images/Todo.png" alt="Todo App" loading="lazy" />
          <h3>Todo App</h3>
          <p>A simple app to manage daily tasks efficiently.</p>
        </div>

        <div className="project">
          <img src="/Images/Weather.png" alt="Weather App" loading="lazy" />
          <h3>Weather App</h3>
          <p>Displays real-time weather updates for any city.</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
