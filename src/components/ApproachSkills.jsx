import { useState } from 'react';
import { Code2, Cpu, Database, Globe, Terminal, Wrench } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const CATEGORY_ICONS = {
  'Programming Languages': Code2,
  'Web Technologies': Globe,
  'AI / ML Libraries': Cpu,
  Databases: Database,
  Tools: Wrench,
};

export default function ApproachSkills() {
  const [activePipelineId, setActivePipelineId] = useState(resumeData.architecturePipelines[0].id);

  const activePipeline =
    resumeData.architecturePipelines.find((p) => p.id === activePipelineId) ||
    resumeData.architecturePipelines[0];

  return (
    <section id="approach" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">03 / Approach &amp; Stack</span>
            <h2 className="section-title">
              Engineering <span className="hero-serif-italic">Architecture</span>
            </h2>
            <p className="section-subtitle">
              How I structure end-to-end applications, RAG retrieval pipelines, and BI reporting
              workflows across my technical stack.
            </p>
          </div>
        </div>

        <div className="approach-layout">
          <aside className="glass-card console-card" aria-label="Core Architecture Blueprint">
            <div className="console-header">
              <span className="console-title">system-architecture.blueprint</span>
              <Terminal size={15} color="var(--blue-glow)" />
            </div>

            <div className="console-tabs" role="tablist" aria-label="Engineering Domains">
              {resumeData.architecturePipelines.map((pipeline) => (
                <button
                  key={pipeline.id}
                  type="button"
                  role="tab"
                  aria-selected={pipeline.id === activePipeline.id}
                  className={`console-tab ${pipeline.id === activePipeline.id ? 'active' : ''}`}
                  onClick={() => setActivePipelineId(pipeline.id)}
                >
                  {pipeline.label}
                </button>
              ))}
            </div>

            <div className="console-body" role="tabpanel">
              <div className="console-badge">{activePipeline.badge}</div>
              <p className="console-summary">{activePipeline.summary}</p>
              <div className="pipeline-list">
                {activePipeline.steps.map((step, index) => (
                  <div key={step.title} className="pipeline-step">
                    <div className="pipeline-step-left">
                      <span className="pipeline-index">0{index + 1}</span>
                      <span className="pipeline-title">{step.title}</span>
                    </div>
                    <span className="pipeline-tech">{step.tech}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <div className="skills-grid">
            {resumeData.skillGroups.map((group, index) => {
              const Icon = CATEGORY_ICONS[group.category] || Code2;
              const isLastOdd = index === resumeData.skillGroups.length - 1;
              return (
                <div
                  key={group.category}
                  className={`glass-card skill-card ${isLastOdd ? 'span-two' : ''}`}
                >
                  <div className="skill-card-head">
                    <h3 className="skill-category-title">
                      <Icon size={17} color="var(--blue-glow)" />
                      <span>{group.category}</span>
                    </h3>
                    <span className="skill-count">0{group.items.length}</span>
                  </div>

                  <div className="skill-pills">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

