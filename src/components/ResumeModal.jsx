import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { personal, education, experience, skillGroups, projects, certifications, languages } =
    resumeData;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="section-kicker" style={{ marginBottom: 0 }}>
              ATS Resume Preview
            </span>
            <h3 id="resume-modal-title" style={{ margin: '0.2rem 0 0' }}>
              {personal.name} — Resume
            </h3>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-blue btn-sm"
              onClick={() => window.print()}
            >
              <Printer size={15} />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close resume modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body">
          <div className="resume-sheet printable-resume">
            <div className="resume-sheet-header">
              <h2>{personal.name.toUpperCase()}</h2>
              <div className="resume-sheet-sub">
                {personal.phone} | {personal.email} | {personal.githubLabel}
              </div>
              <div className="resume-sheet-sub">{personal.roles.join(' | ')}</div>
            </div>

            <div className="resume-sheet-section">
              <h3>Career Objective</h3>
              <p style={{ margin: 0, fontSize: '0.92rem' }}>{personal.careerObjective}</p>
            </div>

            <div className="resume-sheet-section">
              <h3>Education</h3>
              {education.map((edu) => (
                <div key={edu.degree} style={{ marginBottom: '0.55rem' }}>
                  <div className="resume-sheet-row">
                    <span>{edu.degree}</span>
                    <span>{edu.period}</span>
                  </div>
                  <div className="resume-sheet-meta">
                    <span>{edu.institution}</span>
                    <span>{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="resume-sheet-section">
              <h3>Experience</h3>
              {experience.map((exp) => (
                <div key={exp.id} style={{ marginBottom: '0.65rem' }}>
                  <div className="resume-sheet-row">
                    <span>{exp.role}</span>
                    <span>{exp.period}</span>
                  </div>
                  <div className="resume-sheet-meta">
                    <span>{exp.company}</span>
                  </div>
                  <ul>
                    {exp.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="resume-sheet-section">
              <h3>Skills</h3>
              <div style={{ fontSize: '0.9rem', display: 'grid', gap: '0.25rem' }}>
                {skillGroups.map((group) => (
                  <div key={group.category}>
                    <strong>{group.category}:</strong> {group.items.join(', ')}
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-sheet-section">
              <h3>Projects</h3>
              {projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: '0.6rem' }}>
                  <div className="resume-sheet-row">
                    <span>{proj.title}</span>
                  </div>
                  <ul>
                    {proj.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div style={{ fontSize: '0.88rem', marginTop: '-0.3rem' }}>
                    <strong>Technologies:</strong> {proj.technologies.join(', ')}.
                  </div>
                </div>
              ))}
            </div>

            <div className="resume-sheet-section">
              <h3>Certifications</h3>
              <ul>
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    {cert.title} – {cert.issuer}
                  </li>
                ))}
              </ul>
            </div>

            <div className="resume-sheet-section">
              <h3>Languages</h3>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>{languages.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

