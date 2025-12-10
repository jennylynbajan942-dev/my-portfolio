import React from 'react'
import Image from 'next/image'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-img">
              <Image src='/bajan.jpeg' alt='hero-image' width={1000} height={1000}/>
          </div>
          <div className="about-text">
            <h3>My Design Philosophy</h3>
            <p>I believe that great design is not just about aesthetics, but about solving problems and creating meaningful experiences for users. My approach combines user-centered design principles with technical expertise to deliver solutions that are both beautiful and functional.</p>
            <p>With a background in both design and development, I bridge the gap between creative vision and technical implementation, ensuring that every project I work on meets the highest standards of quality and usability.</p>
            <h3>Skills & Expertise</h3>
            <div className="skills">
              <span className="skill">UI/UX Design</span>
              <span className="skill">Front-end Development</span>
              <span className="skill">Responsive Design</span>
              <span className="skill">User Research</span>
              <span className="skill">Prototyping</span>
              <span className="skill">Figma</span>
              <span className="skill">Adobe Creative Suite</span>
              <span className="skill">HTML/CSS</span>
              <span className="skill">JavaScript</span>
              <span className="skill">React</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
