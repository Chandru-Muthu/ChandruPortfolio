import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Database,
  ImagePlus,
  Layers,
  LayoutDashboard,
  Lock,
  MailCheck,
  Server,
  ShieldCheck,
  Tags,
  UserCheck,
} from 'lucide-react';
import { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { FEATURED_PROJECT } from '../data/portfolioData';

const ARCHITECTURE_ICONS = {
  shield: ShieldCheck,
  database: Database,
  mailCheck: MailCheck,
  server: Server,
};

const FEATURE_ICONS = {
  userCheck: UserCheck,
  shield: ShieldCheck,
  imagePlus: ImagePlus,
  tags: Tags,
  dashboard: LayoutDashboard,
  activity: Activity,
  calendar: CalendarDays,
  mailCheck: MailCheck,
};

export function ProjectsSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          eyebrow="03 / Projects"
          title="Featured"
          highlight="Work."
          subtitle="A full-stack engineering project built to solve practical community workflows with secure backend architecture."
        />

        <motion.article
          className="featured-project-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="project-compact-header">
            <div className="project-compact-main">
              <div className="project-badge-row">
                <span className="project-featured-badge">
                  <Layers size={14} aria-hidden="true" />
                  {FEATURED_PROJECT.badge}
                </span>
                <span className="project-status-badge">{FEATURED_PROJECT.status}</span>
              </div>

              <div className="project-title-row">
                <span className="project-title-icon" aria-hidden="true">
                  <Building2 size={22} />
                </span>
                <h3 className="project-title" id="projects-heading">
                  {FEATURED_PROJECT.title}
                </h3>
              </div>

              <p className="project-short-description">{FEATURED_PROJECT.shortDescription}</p>

              <div className="project-compact-actions">
                <button
                  type="button"
                  className="btn btn-primary project-toggle-btn"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-expanded={isExpanded}
                  aria-controls="civiconnect-details"
                >
                  {isExpanded ? (
                    <>
                      Show Less <ChevronUp size={17} aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      View Project Details <ChevronDown size={17} aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="project-compact-visual" aria-hidden="true">
              <div className="project-visual-icons">
                <span className="project-visual-chip">
                  <ShieldCheck size={17} />
                  <span>JWT Auth</span>
                </span>
                <span className="project-visual-chip">
                  <ImagePlus size={17} />
                  <span>Issue Reports</span>
                </span>
                <span className="project-visual-chip">
                  <MailCheck size={17} />
                  <span>Mail Events</span>
                </span>
                <span className="project-visual-chip">
                  <LayoutDashboard size={17} />
                  <span>Admin Panel</span>
                </span>
              </div>
              <p className="project-visual-caption">
                Click &ldquo;View Project Details&rdquo; to inspect architecture, features &amp;
                stack
              </p>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                id="civiconnect-details"
                role="region"
                aria-label="Civiconnect project details"
                className="project-expanded-details"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
              >
                <div className="project-expanded-inner">
                  <div className="project-overview-block">
                    <div>
                      <p className="project-sublabel">Project Overview</p>
                      <p className="project-description">{FEATURED_PROJECT.description}</p>
                    </div>

                    <div className="project-stack-block">
                      <p className="project-sublabel">Technology Stack</p>
                      <ul className="project-tags" aria-label="Technologies used in Civiconnect">
                        {FEATURED_PROJECT.technologies.map((tech) => (
                          <li key={tech} className="project-tag">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="project-features-section" aria-label="Civiconnect key features">
                    <div className="project-features-header">
                      <p className="project-sublabel">Key Features</p>
                      <span className="project-features-count">
                        {FEATURED_PROJECT.keyFeatures.length} Core Capabilities
                      </span>
                    </div>

                    <ul className="project-features-grid">
                      {FEATURED_PROJECT.keyFeatures.map((feature, idx) => {
                        const IconComponent = FEATURE_ICONS[feature.iconKey];
                        return (
                          <motion.li
                            key={feature.text}
                            className="project-feature-item"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.28, delay: idx * 0.03, ease: 'easeOut' }}
                          >
                            <span className="project-feature-icon" aria-hidden="true">
                              <IconComponent size={16} />
                            </span>
                            <span className="project-feature-text">{feature.text}</span>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>

                  <div
                    className="project-architecture-panel"
                    aria-label="Civiconnect architecture and technical highlights"
                  >
                    <div className="architecture-heading">
                      <span>Technical Highlights &amp; Architecture</span>
                      <span>Spring Boot + PostgreSQL</span>
                    </div>

                    <div className="project-architecture-grid">
                      {FEATURED_PROJECT.architecture.map((step) => {
                        const IconComponent = ARCHITECTURE_ICONS[step.iconKey];
                        return (
                          <div className="architecture-step" key={step.title}>
                            <IconComponent
                              size={18}
                              className="architecture-step-icon"
                              aria-hidden="true"
                            />
                            <div>
                              <h4 className="architecture-step-title">{step.title}</h4>
                              <p className="architecture-step-text">{step.text}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="project-expanded-footer">
                    <p className="project-note">
                      <Lock size={14} aria-hidden="true" />
                      <span>Repository and deployment links will be published once finalized.</span>
                    </p>

                    <button
                      type="button"
                      className="btn btn-secondary project-close-btn"
                      onClick={() => setIsExpanded(false)}
                      aria-controls="civiconnect-details"
                    >
                      Show Less <ChevronUp size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.article>
      </div>
    </section>
  );
}
