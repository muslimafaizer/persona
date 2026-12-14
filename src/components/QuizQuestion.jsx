import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calendar,
  Camera,
  Check,
  CheckSquare,
  Coffee,
  Compass,
  Cpu,
  Eye,
  Feather,
  Flame,
  HandHeart,
  Headphones,
  Heart,
  Layers,
  ListChecks,
  Map,
  MessageCircle,
  Moon,
  Orbit,
  Rocket,
  Scale,
  ShieldCheck,
  Shuffle,
  Sliders,
  Smile,
  Sparkle,
  Sparkles,
  Sun,
  Users,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  BarChart3,
  Calendar,
  Camera,
  CheckSquare,
  Coffee,
  Compass,
  Cpu,
  Eye,
  Feather,
  Flame,
  HandHeart,
  Headphones,
  Heart,
  Layers,
  ListChecks,
  Map,
  MessageCircle,
  Moon,
  Orbit,
  Rocket,
  Scale,
  ShieldCheck,
  Shuffle,
  Sliders,
  Smile,
  Sparkle,
  Sparkles,
  Sun,
  Users,
  Wind,
  Wrench,
  Zap,
};

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedOptionId,
  onSelect,
  onPrevious,
  onNext,
  canGoBack,
  isLastQuestion,
}) {
  return (
    <motion.section
      key={question.id}
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card question-card"
      aria-labelledby={`question-heading-${question.id}`}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.8rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.09em',
          color: 'var(--accent-pink)',
          marginBottom: '12px',
        }}
      >
        <span>Prompt {String(questionNumber).padStart(2, '0')}</span>
        <span style={{ opacity: 0.4 }}>•</span>
        <span style={{ color: 'var(--text-muted)' }}>Choose what feels natural</span>
      </div>

      <h2
        id={`question-heading-${question.id}`}
        className="font-display"
        style={{
          fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
          lineHeight: 1.25,
          margin: '0 0 8px',
          color: 'var(--text-primary)',
        }}
      >
        {question.prompt}
      </h2>

      {question.context && (
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
          {question.context}
        </p>
      )}

      <div
        className="answer-options-grid"
        role="radiogroup"
        aria-labelledby={`question-heading-${question.id}`}
      >
        {question.options.map((option, idx) => {
          const isSelected = selectedOptionId === option.id;
          const IconComponent = ICON_MAP[option.icon] || Sparkles;

          return (
            <motion.button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`answer-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect(option.id)}
              whileTap={{ scale: 0.99 }}
            >
              <div className="answer-card-top">
                <span className="answer-icon-wrap">
                  <IconComponent size={20} aria-hidden="true" />
                </span>
                <span className="answer-check-pill" aria-hidden="true">
                  <Check size={14} strokeWidth={3} />
                </span>
              </div>

              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: isSelected ? '#FF94C8' : 'var(--text-muted)',
                    marginBottom: '4px',
                  }}
                >
                  Option {idx === 0 ? 'A' : 'B'}
                </div>
                <div
                  className="font-display"
                  style={{
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    marginBottom: '6px',
                  }}
                >
                  {option.title}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.92rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.5,
                  }}
                >
                  {option.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="quiz-nav-footer">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onPrevious}
          disabled={!canGoBack}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Previous
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {!selectedOptionId && (
            <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Select an answer to continue
            </span>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={onNext}
            disabled={!selectedOptionId}
          >
            {isLastQuestion ? 'Complete & Reveal Result' : 'Next Question'}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        style={{
          marginTop: '14px',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
          textAlign: 'right',
        }}
      >
        Question {questionNumber} of {totalQuestions} • You can revisit and edit previous answers anytime
      </div>
    </motion.section>
  );
}
