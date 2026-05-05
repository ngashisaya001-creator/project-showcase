// ProjectForm.jsx - form to add a new project to the showcase
// Connected to: App.jsx

import React, { useState } from "react"

function ProjectForm({ onAddProject }) {
  // controlled state for each form field
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("Web Development")
  const [link, setLink] = useState("")

  // handle form submission
  function handleSubmit(e) {
    e.preventDefault()

    // build the new project object
    const newProject = {
      id: Date.now(),
      title: title,
      description: description,
      category: category,
      link: link,
      image: "https://via.placeholder.com/400x200",
    }

    // send new project up to App
    onAddProject(newProject)

    // reset form fields after submit
    setTitle("")
    setDescription("")
    setCategory("Web Development")
    setLink("")
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>Add New Project</h2>

      <label htmlFor="title">Title:</label>
      <input
        id="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <label htmlFor="description">Description:</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <label htmlFor="category">Category:</label>
      <select
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Web Development">Web Development</option>
        <option value="Design">Design</option>
        <option value="Mobile">Mobile</option>
      </select>

      <label htmlFor="link">Project Link:</label>
      <input
        id="link"
        type="text"
        value={link}
        onChange={(e) => setLink(e.target.value)}
      />

      <button type="submit">Add Project</button>
    </form>
  )
}

export default ProjectForm
