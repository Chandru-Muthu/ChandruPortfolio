import { motion } from 'framer-motion';

export function SectionHeader({ eyebrow, title, highlight, subtitle }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">
        {title} {highlight && <span>{highlight}</span>}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </motion.div>
  );
}
