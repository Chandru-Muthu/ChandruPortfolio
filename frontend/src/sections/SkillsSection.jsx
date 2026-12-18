import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Code2,
  Coffee,
  Database,
  GitBranch,
  Palette,
  Server,
} from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { SectionHeader } from '../components/SectionHeader';
import { SKILLS_LIST } from '../data/portfolioData';

const SKILL_ICONS = {
  coffee: Coffee,
  server: Server,
  code: Code2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  database: Database,
  gitBranch: GitBranch,
  github: GitHubIcon,
};

export function SkillsSection() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          eyebrow="02 / Skills"
          title="Core Technical"
          highlight="Toolkit."
          subtitle="Technologies I use across backend services, relational data persistence, modern frontend interfaces, and collaborative workflows."
        />

        <div className="skills-grid" id="skills-heading">
          {SKILLS_LIST.map((skill, idx) => {
            const IconComponent = SKILL_ICONS[skill.iconKey];
            return (
              <motion.article
                key={skill.name}
                className="skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: 'easeOut' }}
                whileHover={{ y: -4 }}
              >
                <div className="skill-card-top">
                  <span className="skill-icon-wrap" aria-hidden="true">
                    <IconComponent size={20} />
                  </span>
                  <span className="skill-category-tag">{skill.category}</span>
                </div>

                <div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <p className="skill-focus">{skill.focus}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
