import ProjectCard from './ProjectCard'

function ProjectList({ projects }) {
  if (!projects.length) {
    return <p>No projects match your search. Try another keyword.</p>
  }

  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

export default ProjectList
