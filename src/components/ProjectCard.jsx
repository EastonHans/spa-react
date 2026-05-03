function ProjectCard({ project }) {
  return (
    <article className="project-card" data-testid="project-card">
      <div className="project-card-header">
        <span className="project-card-folder" aria-hidden="true">📁</span>
        <span className="project-card-status">Active</span>
      </div>
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-description">{project.description}</p>
    </article>
  )
}

export default ProjectCard