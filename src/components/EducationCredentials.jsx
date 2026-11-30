import { Award, GraduationCap, Languages } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function EducationCredentials() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">04 / Background</span>
            <h2 className="section-title">
              Education &amp; <span className="hero-serif-italic">Credentials</span>
            </h2>
          </div>
        </div>

        <div className="credentials-grid">
          <div className="glass-card panel-card">
            <h3 className="panel-title">
              <GraduationCap size={19} color="var(--blue-glow)" />
              <span>Education</span>
            </h3>

            <div className="edu-list">
              {resumeData.education.map((edu) => (
                <div key={edu.degree} className="edu-item">
                  <div className="edu-top">
                    <span className="edu-degree">{edu.degree}</span>
                    <span className="period-badge">{edu.period}</span>
                  </div>
                  <div className="edu-institution">{edu.institution}</div>
                  <span className="edu-score">{edu.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card panel-card">
            <h3 className="panel-title">
              <Award size={19} color="var(--blue-glow)" />
              <span>Certifications</span>
            </h3>

            <div className="cert-list">
              {resumeData.certifications.map((cert) => (
                <div key={cert.title} className="cert-item">
                  <span style={{ fontWeight: 600 }}>{cert.title}</span>
                  <span className="cert-issuer">{cert.issuer}</span>
                </div>
              ))}
            </div>

            <h3 className="panel-title" style={{ marginBottom: '0.9rem' }}>
              <Languages size={19} color="var(--blue-glow)" />
              <span>Languages</span>
            </h3>

            <div className="lang-row">
              {resumeData.languages.map((language) => (
                <span key={language} className="lang-chip">
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
