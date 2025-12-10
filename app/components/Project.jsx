import React from 'react'
import Image from 'next/image'

export default function Project() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-img">
              <Image 
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80" 
                alt="E-commerce Platform"
                width={500}
                height={500}
              />
            </div>
            <div className="project-info">
              <h3>E-commerce Platform</h3>
              <p>A fully responsive e-commerce website with intuitive product filtering, seamless cart functionality, and secure checkout process.</p>
              <div className="project-links">
                <a href="#"><i className="fas fa-external-link-alt"></i> Live Demo</a>
                <a href="#"><i className="fab fa-github"></i> Source Code</a>
              </div>
            </div>
          </div>
            <div className="project-card">
              <div className="project-img">
                <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                alt="Task Management App"
                width={500}
                height={500}
                />
              </div>
              <div className="project-info">
                <h3>Task Management App</h3>
                <p>A productivity application featuring drag-and-drop functionality, deadline tracking, and team collaboration features.</p>
                <div className="project-links">
                  <a href="#"><i className="fas fa-external-link-alt"></i> Live Demo</a>
                  <a href="#"><i className="fab fa-github"></i> Source Code</a>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-img">
                <Image src="https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1036&q=80" 
                alt="Weather Dashboard" 
                width={500}
                height={500}
              />
              </div>
              <div className="project-info">
                <h3>Weather Dashboard</h3>
                <p>A responsive weather application that displays current conditions and extended forecasts for multiple cities with intuitive data visualization.</p>
                <div className="project-links">
                  <a href="#"><i className="fas fa-external-link-alt"></i> Live Demo</a>
                  <a href="#"><i className="fab fa-github"></i> Source Code</a>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}
