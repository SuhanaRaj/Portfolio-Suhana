import data from '../data/portfolioData.js'
import Section from './Section.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  const { projects } = data
  return (
    <Section id="projects" title={projects.title} description={projects.description} tone="alt">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.items.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </Section>
  )
}
