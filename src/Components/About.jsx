import React from "react";

function About() {
  return (
    <section className="about-section" id="about">
      <h2>About Me</h2>

      {/* 👇 Your lazy loaded profile image */}
      <img
        src="/Images/Profile.jpg.png"
        alt="Profile"
        loading="lazy"
        className="profile-img"
      />

      <p>
        Hello! I'm Mukesh Dubey, a passionate Frontend Developer skilled in
        HTML, CSS, JavaScript, and React. I love creating responsive and
        visually appealing web applications.
      </p>
    </section>
  );
}

export default About;
