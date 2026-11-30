import { FileText, Github, Mail, Phone } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const STACK_WORDMARKS = [
  'PYTHON',
  'REACT.JS',
  'FLASK',
  'LANGCHAIN',
  'FAISS',
  'MONGODB',
  'THISAI',
  'ADROIT',
  'IBM COGNOS',
];

export default function Hero({ onOpenResume }) {
  const { personal } = resumeData;

  return (
    <section id="top" className="hero">
      <aside className="left-rail" aria-label="Quick Contact Links">
        <a
          href={personal.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="rail-tile"
          aria-label="GitHub Profile"
          title={personal.githubLabel}
        >
          <Github size={17} />
        </a>
        <a
          href={`mailto:${personal.email}`}
          className="rail-tile"
          aria-label="Send Email"
          title={personal.email}
        >
          <Mail size={17} />
        </a>
        <a
          href={`tel:${personal.phone}`}
          className="rail-tile"
          aria-label="Call Phone"
          title={personal.phone}
        >
          <Phone size={17} />
        </a>
        <button
          type="button"
          className="rail-tile"
          onClick={onOpenResume}
          aria-label="Open Printable Resume"
          title="Open Printable Resume"
        >
          <FileText size={17} />
        </button>
      </aside>

      <div className="hero-center">
        <div className="hero-eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          <span>B.Tech AI &amp; Data Science · {personal.graduationYear}</span>
        </div>

        <h1 className="hero-display">
          I’m {personal.name},
          <br />
          Full-Stack &amp; <span className="hero-serif-italic">AI Engineer.</span>
        </h1>

        <p className="hero-subtitle">{personal.careerObjective}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-frosted">
            Explore projects
          </a>
          <a href="#contact" className="btn btn-outline">
            Get in touch
          </a>
        </div>
      </div>

      <div className="hero-marquee-bar" aria-label="Core Technologies and Experience">
        <div className="container stack-strip">
          {STACK_WORDMARKS.map((word) => (
            <span key={word} className="stack-wordmark">
              {word}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
