import { projects } from '../data/portfolio'
import { ProjectCard } from '../components/ProjectCard'
import { SectionHeading } from '../components/SectionHeading'

export function Projects() {
  return (
    <section className="section section--deep" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that turn complexity into useful workflows"
          titleId="projects-title"
          description="Practical solutions designed around accuracy, clear human review, and measurable reductions in repetitive work."
        />
        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  )
}
