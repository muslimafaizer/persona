import React from 'react';
import { motion } from 'framer-motion';

export default function FeatureCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.article
      className="glass-card glass-card-interactive feature-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div className="feature-icon-box">
        {Icon && <Icon size={22} aria-hidden="true" />}
      </div>
      <h3
        className="font-display"
        style={{ fontSize: '1.16rem', fontWeight: 700, margin: 0, color: 'var(--text-primary)' }}
      >
        {title}
      </h3>
      <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
        {description}
      </p>
    </motion.article>
  );
}
