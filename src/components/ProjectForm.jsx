import { useState } from 'react'

function ProjectForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      return
    }

    const randomId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

    onAdd({
      id: randomId,
      title: trimmedTitle,
      description: description.trim() || 'No description provided yet.',
    })

    setTitle('')
    setDescription('')
  }

  return (
    <form onSubmit={handleSubmit} aria-label="project submission form">
      <div className="form-group">
        <label htmlFor="project-title">Title</label>
        <input
          id="project-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter project title"
          aria-required="true"
        />
      </div>

      <div className="form-group">
        <label htmlFor="project-description">Description</label>
        <textarea
          id="project-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Enter a short project description"
        />
      </div>

      <button type="submit" disabled={!title.trim()}>
        Add
      </button>
    </form>
  )
}

export default ProjectForm
