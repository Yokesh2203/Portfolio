import { Briefcase, Calendar } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">02 / Experience</span>
            <h2 className="section-title">
              Applied <span className="hero-serif-italic">Internships</span>
            </h2>
            <p className="section-subtitle">
              Hands-on industry exposure across Retrieval-Augmented Generation (RAG) systems and
              Business Intelligence dashboards.
            </p>
          </div>
        </div>

        <div className="timeline">
          {resumeData.experience.map((item) => (
            <article key={item.id} className="glass-card exp-card">
              <div className="exp-top">
                <div>
                  <h3 className="exp-role">{item.role}</h3>
                  <div className="exp-company">
                    <Briefcase size={15} />
                    <span>{item.company}</span>
                  </div>
                </div>

                <div className="exp-meta">
                  <span className="period-badge">
                    <Calendar size={14} />
                    <span>{item.period}</span>
                  </span>
                  <span className="mode-label">{item.mode}</span>
                </div>
              </div>

              <ul className="bullet-list">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="tag-row">
                {item.stack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
