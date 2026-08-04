import { ExternalLink, GitBranch } from './Icon'
import type { Project } from '../types/portfolio'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className={`project-card${project.featured ? ' project-card--featured' : ''}`}>
      <div className="project-card__visual">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      <div className="project-card__body">
        <div className="project-card__number" aria-hidden="true">0{index + 1}</div>
        <h3>{project.title}</h3>
        <p className="project-card__intro">{project.description}</p>

        <div className="project-card__details">
          {project.problem && (
            <div>
              <h4>Problem</h4>
              <p>{project.problem}</p>
            </div>
          )}
          {project.solution && (
            <div>
              <h4>Solution</h4>
              <p>{project.solution}</p>
            </div>
          )}
          {project.role && (
            <div>
              <h4>My role</h4>
              <ul>
                {project.role.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}
          {project.features && (
            <div>
              <h4>Key features</h4>
              <ul>
                {project.features.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}
          <div>
            <h4>Outcome</h4>
            <p>{project.outcome}</p>
          </div>
        </div>

        <ul className="tag-list" aria-label="Tools used">
          {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>

        {(project.liveUrl || project.repositoryUrl) && (
          <div className="project-card__actions">
            {project.liveUrl && (
              <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">
                View Live Project <ExternalLink aria-hidden="true" size={17} />
              </a>
            )}
            {project.repositoryUrl && (
              <a className="button button--secondary" href={project.repositoryUrl} target="_blank" rel="noreferrer">
                <GitBranch aria-hidden="true" size={17} /> View GitHub Repository
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
