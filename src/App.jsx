// App.jsx - root component that holds all state and renders the full page
// Connected to: SearchBar.jsx, ProjectForm.jsx, ProjectList.jsx

import React, { useState } from "react"
import SearchBar from "./components/SearchBar"
import ProjectForm from "./components/ProjectForm"
import ProjectList from "./components/ProjectList"
import projectData from "./projects"
import "./App.css"

function App() {
  // projects state holds all projects including newly added ones
  const [projects, setProjects] = useState(projectData)

  // search state tracks what the user is typing in the search bar
  const [search, setSearch] = useState("")

  // add a new project to the list
  function handleAddProject(newProject) {
    setProjects((prev) => [...prev, newProject])
  }

  // filter projects dynamically as user types in search bar
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      {/* header section */}
      <header className="hero">
        <h1>Creative Agency</h1>
        <p>We build beautiful digital experiences</p>
      </header>

      {/* search bar to filter projects */}
      <SearchBar search={search} onSearchChange={setSearch} />

      {/* project grid */}
      <main className="main-content">
        <ProjectList projects={filteredProjects} />
      </main>

      {/* form to add new projects */}
      <section className="form-section">
        <ProjectForm onAddProject={handleAddProject} />
      </section>
    </div>
  )
}

export default App
