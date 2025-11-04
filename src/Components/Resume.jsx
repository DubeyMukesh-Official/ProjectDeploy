import React from "react";


function Resume() {
  return (
    <section id="resume" className="section">
      <h2>Resume</h2>
      <p>Download my resume below:</p>
      <a
        href="/Mukesh_Dubey_Resume.pdf"
        download
        className="resume-btn"
      >
        Download Resume
      </a>
    </section>
  );
}

export default Resume;
