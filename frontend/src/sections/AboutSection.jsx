import { motion } from 'framer-motion';
import {
  Calendar,
  Compass,
  GraduationCap,
  Layers,
  Layout,
  Server,
  Target,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { ABOUT_HIGHLIGHTS, ABOUT_PILLARS } from '../data/portfolioData';

const PILLAR_ICONS = {
  graduation: GraduationCap,
  calendar: Calendar,
  layers: Layers,
  target: Target,
};

const HIGHLIGHT_ICONS = {
  server: Server,
  layout: Layout,
  compass: Compass,
};

export function AboutSection() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          eyebrow="01 / About"
          title="Engineering Mindset,"
          highlight="Full Stack Focus."
          subtitle="A third-year Computer Science and Engineering (AI & Analytics) student dedicated to building dependable end-to-end software."
        />

        <div className="about-grid">
          <motion.article
            className="about-story-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <h3 className="about-lead" id="about-heading">
              Driven by <span>Java Full Stack Development</span> and purposeful software design.
            </h3>

            <p className="about-paragraph">
              I am currently in my third year pursuing Computer Science and Engineering
              (AI &amp; Analytics). My academic journey has built a strong foundation in
              computing fundamentals while sparking a deep interest in Java Full Stack
              Development.
            </p>

            <p className="about-paragraph">
              As I prepare for software development placements, I focus on translating
              real-world requirements into clean, maintainable web applications—combining
              structured Spring Boot backends, PostgreSQL data models, and responsive React
              interfaces.
            </p>

            <div className="about-pillars">
              {ABOUT_PILLARS.map((pillar) => {
                const IconComponent = PILLAR_ICONS[pillar.iconKey];
                return (
                  <div className="about-pillar" key={pillar.label}>
                    <IconComponent
                      size={18}
                      className="about-pillar-icon"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="about-pillar-label">{pillar.label}</p>
                      <p className="about-pillar-value">{pillar.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.article>

          <div className="about-highlights">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const IconComponent = HIGHLIGHT_ICONS[item.iconKey];
              return (
                <motion.div
                  className="about-highlight-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                >
                  <div className="highlight-header">
                    <span className="highlight-icon-box" aria-hidden="true">
                      <IconComponent size={18} />
                    </span>
                    <h3 className="highlight-title">{item.title}</h3>
                  </div>
                  <p className="highlight-desc">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
