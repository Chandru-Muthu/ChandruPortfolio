import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { SectionHeader } from '../components/SectionHeader';
import { CONTACT_CHANNELS } from '../data/portfolioData';

const CHANNEL_ICONS = {
  mail: Mail,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

export function ContactSection() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          eyebrow="04 / Contact"
          title="Let's Connect &"
          highlight="Collaborate."
          subtitle="Preparing for software development placements and open to discussing full-stack engineering opportunities."
        />

        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div>
            <h3 className="contact-cta-title" id="contact-heading">
              Ready to contribute to <span>impactful engineering teams.</span>
            </h3>
            <p className="contact-cta-text">
              Whether you&apos;re recruiting for software developer roles, exploring Java Full Stack
              projects, or want to connect around engineering and technology, feel free to
              reach out.
            </p>
            <div className="contact-cta-actions">
              <a href="mailto:chandrukamatchi0@gmail.com" className="btn btn-primary">
                Send an Email <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="#projects" className="btn btn-secondary">
                Review Civiconnect
              </a>
            </div>
          </div>

          <div className="contact-channels" aria-label="Contact links">
            {CONTACT_CHANNELS.map((channel) => {
              const IconComponent = CHANNEL_ICONS[channel.iconKey];
              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.isExternal ? '_blank' : undefined}
                  rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                  className="contact-channel-item"
                  aria-label={
                    channel.isExternal
                      ? `${channel.label}: ${channel.displayValue} (opens in a new tab)`
                      : `${channel.label}: ${channel.displayValue}`
                  }
                >
                  <div className="contact-channel-left">
                    <span className="contact-channel-icon" aria-hidden="true">
                      <IconComponent size={19} />
                    </span>
                    <div>
                      <p className="contact-channel-label">{channel.label}</p>
                      <p className="contact-channel-value">{channel.displayValue}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="contact-channel-arrow"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
