import { useState } from 'react'
import './App.css'
import ProjectForm from './components/ProjectForm'
import ProjectList from './components/ProjectList'
import SearchBar from './components/SearchBar'

const initialProjects = [
  {
    id: '1',
    title: 'Brand Refresh',
    description:
      'A full identity overhaul for a boutique agency, including web, print, and digital assets.',
  },
  {
    id: '2',
    title: 'Product Launch Campaign',
    description:
      'A responsive landing page and social campaign for a tech product debut.',
  },
  {
    id: '3',
    title: 'Creative Studio Portfolio',
    description:
      'A modern showcase site for a creative team with animated case studies.',
  },
]

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [searchTerm, setSearchTerm] = useState('')

  const handleAddProject = (newProject) => {
    setProjects((currentProjects) => [newProject, ...currentProjects])
  }

  const projectCount = projects.length
  const filteredProjects = projects.filter((project) => {
    const query = searchTerm.trim().toLowerCase()
    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    )
  })

  return (
    <div className="app-shell">
      <header className="hero-panel">
        <div>
          <p className="eyebrow">Creative Agency Showcase</p>
          <h1>Personal Project Showcase App</h1>
          <p className="hero-copy">
            Display your portfolio, add fresh work, and help new collaborators
            explore completed projects.
          </p>
        </div>
      </header>

      <main className="layout-grid">
        <section className="panel form-panel">
          <h2>Add Project</h2>
          <ProjectForm onAdd={handleAddProject} />
        </section>

        <section className="panel projects-panel">
          <div className="projects-header">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
            <p className="project-count">{projectCount} projects available</p>
          </div>

          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  )
}

export default App
