import { useEffect, useState } from 'react';
import { BrainCircuit, ExternalLink, Layers, Server, UtensilsCrossed, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const CATEGORY_FILTERS = ['All', 'Full-Stack', 'AI / RAG'];

const PROJECT_ICONS = {
  'cloud-kitchen': Server,
  'rag-system': BrainCircuit,
  'vj-home-food': UtensilsCrossed,
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    filter === 'All'
      ? resumeData.projects
      : resumeData.projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="stats-grid">
          {resumeData.highlights.map((item) => (
            <div key={item.label} className="glass-card stat-card">
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
              <div className="stat-detail">{item.detail}</div>
            </div>
          ))}
        </div>

        <div className="section-header">
          <div>
            <span className="section-kicker">01 / Work</span>
            <h2 className="section-title">
              Selected <span className="hero-serif-italic">Projects</span>
            </h2>
            <p className="section-subtitle">
              Full-stack web platforms and Retrieval-Augmented Generation systems built with Python,
              React.js, Flask, LangChain, MongoDB, and FAISS.
            </p>
          </div>

          <div className="filter-group" role="group" aria-label="Filter projects by domain">
            {CATEGORY_FILTERS.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const IconComponent = PROJECT_ICONS[project.id] || Layers;
            return (
              <article key={project.id} className="glass-card project-card">
                <div>
                  <div className="project-head">
                    <div className="project-icon">
                      <IconComponent size={19} />
                    </div>
                    <span className="project-category">{project.category}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-tagline">{project.tagline}</p>

                  <ul className="bullet-list">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-footer">
                  <div className="tag-row">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>System Architecture</span>
                      <Layers size={14} />
                    </button>

                    <a
                      href={resumeData.personal.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      <span>GitHub</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="section-kicker" style={{ marginBottom: 0 }}>
                  {selectedProject.category} Architecture
                </span>
                <h3 id="project-modal-title" style={{ margin: '0.2rem 0 0' }}>
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                className="icon-btn"
                aria-label="Close architecture modal"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>
                {selectedProject.tagline}
              </p>

              <h4 style={{ marginBottom: '0.6rem' }}>Key Implementation Details</h4>
              <ul className="bullet-list">
                {selectedProject.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <h4 style={{ marginBottom: '0.6rem' }}>System Flow &amp; Components</h4>
              <div className="pipeline-list" style={{ marginBottom: '1.25rem' }}>
                {selectedProject.architecture.map((layer, index) => (
                  <div key={layer} className="pipeline-step">
                    <div className="pipeline-step-left">
                      <span className="pipeline-index">0{index + 1}</span>
                      <span style={{ fontSize: '0.9rem' }}>{layer}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="tag-row" style={{ marginBottom: '1.25rem' }}>
                {selectedProject.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={resumeData.personal.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-blue"
              >
                <span>View Profile on GitHub</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
