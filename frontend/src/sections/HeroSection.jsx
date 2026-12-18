import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import profilePhoto from '../assets/chandru-profile.webp.jpeg';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { HERO_DATA } from '../data/portfolioData';

export function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <div className="hero-badge">
              <motion.span
                className="status-dot"
                aria-hidden="true"
                animate={{ opacity: [0.65, 1, 0.65], scale: [1, 1.15, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <span>{HERO_DATA.badge}</span>
            </div>

            <p className="hero-intro">{HERO_DATA.intro}</p>

            <h1 className="hero-name" id="hero-heading">
              {HERO_DATA.name}
              <span>.</span>
              {HERO_DATA.nameSuffix}
            </h1>

            <h2 className="hero-role">
              {HERO_DATA.rolePrefix} <span>{HERO_DATA.roleHighlight}</span>
            </h2>

            <p className="hero-description">{HERO_DATA.description}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                Explore My Work <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-secondary">
                Contact Me
              </a>
            </div>

            <div className="hero-socials" aria-label="Developer profile links">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="social-icon-link"
                aria-label="GitHub profile placeholder"
              >
                <GitHubIcon size={19} aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="social-icon-link"
                aria-label="LinkedIn profile placeholder"
              >
                <LinkedInIcon size={19} aria-hidden="true" />
              </a>
              <a
                href="mailto:your-email@example.com"
                className="social-icon-link"
                aria-label="Email placeholder"
              >
                <Mail size={19} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <div className="hero-visual">
            <div className="hero-visual-glow" aria-hidden="true" />

            <motion.div
              className="hero-photo-card"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
            >
              <img
                src={profilePhoto}
                alt="Chandru.M — Java Full Stack Developer"
                className="hero-photo-img"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          aria-hidden="true"
        >
          <span className="scroll-indicator-line" />
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-indicator-line" />
        </motion.div>
      </div>
    </section>
  );
}
