import { motion } from 'framer-motion';
import { Code2, Terminal } from 'lucide-react';

const CODE_LINES = [
  {
    num: 1,
    content: (
      <>
        <span className="tok-keyword">public class</span>{' '}
        <span className="tok-type">Developer</span> {'{'}
      </>
    ),
  },
  {
    num: 2,
    content: (
      <>
        {'  '}
        <span className="tok-type">String</span> name ={' '}
        <span className="tok-string">&quot;Chandru&quot;</span>;
      </>
    ),
  },
  {
    num: 3,
    content: (
      <>
        {'  '}
        <span className="tok-type">String</span> role ={' '}
        <span className="tok-string">&quot;Java Full Stack&quot;</span>;
      </>
    ),
  },
  {
    num: 4,
    content: (
      <>
        {'  '}
        <span className="tok-type">String</span> focus ={' '}
        <span className="tok-string">&quot;Spring Boot &amp; React&quot;</span>;
      </>
    ),
  },
  {
    num: 5,
    content: (
      <>
        {'  '}
        <span className="tok-keyword">boolean</span> cleanCode ={' '}
        <span className="tok-bool">true</span>;
      </>
    ),
  },
  {
    num: 6,
    content: <>{' '}</>,
  },
  {
    num: 7,
    content: (
      <>
        {'  '}
        <span className="tok-keyword">void</span>{' '}
        <span className="tok-method">buildSolutions</span>() {'{'}
      </>
    ),
  },
  {
    num: 8,
    content: (
      <>
        {'    '}designApi();{' '}
        <span className="tok-comment">// REST + JWT</span>
      </>
    ),
  },
  {
    num: 9,
    content: (
      <>
        {'    '}craftUI();{' '}
        <span className="tok-comment">// React + CSS</span>
      </>
    ),
  },
  {
    num: 10,
    content: (
      <>
        {'    '}shipWithCare();
        <motion.span
          className="code-cursor"
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
        />
      </>
    ),
  },
  {
    num: 11,
    content: <>{'  }'}</>,
  },
  {
    num: 12,
    content: <>{'}'}</>,
  },
];

export function CodeEditorCard() {
  return (
    <div className="hero-visual">
      <div className="hero-visual-glow" aria-hidden="true" />
      <motion.div
        className="orbit-ring orbit-ring--outer"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="orbit-ring orbit-ring--inner"
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="code-editor-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        whileHover={{ y: -4 }}
      >
        <div className="code-editor-header">
          <div className="window-controls" aria-hidden="true">
            <span className="window-dot window-dot--red" />
            <span className="window-dot window-dot--yellow" />
            <span className="window-dot window-dot--green" />
          </div>
          <div className="code-file-tab">
            <Terminal size={13} aria-hidden="true" />
            <span>Developer.java</span>
          </div>
          <span className="code-file-badge">Java</span>
        </div>

        <div className="code-editor-body" role="region" aria-label="Developer profile code preview">
          {CODE_LINES.map((line, idx) => (
            <motion.div
              key={line.num}
              className="code-line"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.28 + idx * 0.04 }}
            >
              <span className="code-line-num">{line.num}</span>
              <code className="code-line-text">{line.content}</code>
            </motion.div>
          ))}
        </div>

        <div className="code-editor-footer">
          <span className="code-editor-status">
            <Code2 size={15} aria-hidden="true" />
            <span>Clean Code • Scalable Architecture</span>
          </span>
          <span>UTF-8</span>
        </div>
      </motion.div>
    </div>
  );
}
