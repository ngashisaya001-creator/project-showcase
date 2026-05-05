// ProjectList.jsx - renders a grid of ProjectCard components
// Connected to: App.jsx

import React from "react"
import ProjectCard from "./ProjectCard"

function ProjectList({ projects }) {
  // show a message if no projects match the search
  if (projects.length === 0) {
    return <p className="no-results">No projects found.</p>
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

export default ProjectList
