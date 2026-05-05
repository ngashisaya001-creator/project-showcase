// ProjectCard.jsx - displays a single project with its details
// Connected to: ProjectList.jsx

import React from "react"

function ProjectCard({ project }) {
  const { title, description, category, image, link } = project

  return (
    <div className="project-card">
      <img src={image} alt={title} />
      <div className="card-body">
        <span className="category">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <a href={link} target="_blank" rel="noreferrer">
          View Project
        </a>
      </div>
    </div>
  )
}

export default ProjectCard
