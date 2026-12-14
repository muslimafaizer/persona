import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Compass, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { QUESTIONS } from '../data/questions.js';
import ProgressBar from '../components/ProgressBar.jsx';
import QuizQuestion from '../components/QuizQuestion.jsx';
import { calculatePersonality } from '../utils/personalityCalculator.js';
import {
  clearQuizProgress,
  loadLatestResult,
  loadQuizProgress,
  saveLatestResult,
  saveQuizProgress,
} from '../utils/storage.js';

export default function Quiz() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const forceFresh = searchParams.get('fresh') === '1';

  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleting, setIsCompleting] = useState(false);
  const [completedResult, setCompletedResult] = useState(null);
  const [savedResult, setSavedResult] = useState(null);

  // Restore saved progress on mount unless fresh restart is explicitly requested
  useEffect(() => {
    setSavedResult(loadLatestResult());

    if (forceFresh) {
      clearQuizProgress();
      setStarted(true);
      setCurrentIndex(0);
      setAnswers({});
      setSearchParams({}, { replace: true });
      return;
    }

    const storedProgress = loadQuizProgress();
    if (storedProgress) {
      setAnswers(storedProgress.answers || {});
      const clampedIndex = Math.min(
        Math.max(storedProgress.currentIndex || 0, 0),
        QUESTIONS.length - 1
      );
      setCurrentIndex(clampedIndex);
      if (storedProgress.started && Object.keys(storedProgress.answers || {}).length > 0) {
        setStarted(false); // Show intro with Resume button so user chooses smoothly
      }
    }
  }, [forceFresh, setSearchParams]);

  // Persist ongoing quiz answers automatically so accidental refresh/navigation never loses progress
  useEffect(() => {
    if (isCompleting) return;
    if (started || Object.keys(answers).length > 0) {
      saveQuizProgress({
        started,
        currentIndex,
        answers,
      });
    }
  }, [started, currentIndex, answers, isCompleting]);

  // Auto-redirect gently after completion screen settles
  useEffect(() => {
    if (!isCompleting || !completedResult) return undefined;
    const timer = setTimeout(() => {
      navigate('/results', { state: { result: completedResult } });
    }, 1150);
    return () => clearTimeout(timer);
  }, [isCompleting, completedResult, navigate]);

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => Boolean(answers[q.id])).length,
    [answers]
  );

  const currentQuestion = QUESTIONS[currentIndex];
  const selectedOptionId = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleStartFresh = () => {
    clearQuizProgress();
    setAnswers({});
    setCurrentIndex(0);
    setIsCompleting(false);
    setCompletedResult(null);
    setStarted(true);
  };

  const handleResumeQuiz = () => {
    const firstUnanswered = QUESTIONS.findIndex((q) => !answers[q.id]);
    if (firstUnanswered !== -1) {
      setCurrentIndex(firstUnanswered);
    }
    setStarted(true);
  };

  const handleSelectOption = (optionId) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!selectedOptionId) return;

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    // Ensure all 16 questions are answered (jump to any missing question if somehow incomplete)
    const missingIdx = QUESTIONS.findIndex((q) => !answers[q.id]);
    if (missingIdx !== -1) {
      setCurrentIndex(missingIdx);
      return;
    }

    const result = calculatePersonality(answers);
    saveLatestResult(result);
    clearQuizProgress();
    setCompletedResult(result);
    setIsCompleting(true);
  };

  if (isCompleting && completedResult) {
    return (
      <section className="quiz-page">
        <div className="container">
          <div className="quiz-shell">
            <motion.div
              className="glass-card quiz-intro-card"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              role="status"
              aria-live="polite"
            >
              <div
                style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '20px',
                  margin: '0 auto 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--gradient-brand)',
                  color: '#FFFFFF',
                  boxShadow: 'var(--shadow-glow-pink)',
                }}
              >
                <CheckCircle2 size={34} aria-hidden="true" />
              </div>

              <span className="eyebrow">All 16 Questions Complete</span>
              <h1
                className="section-heading"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', marginTop: '16px' }}
              >
                Your Personality Profile Is Ready!
              </h1>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  maxWidth: '480px',
                  margin: '0 auto 28px',
                }}
              >
                We have mapped your responses across all four dimensions. Opening your personalized
                results dashboard now...
              </p>

              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => navigate('/results', { state: { result: completedResult } })}
              >
                View My Results
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  if (!started) {
    const hasPartialProgress = answeredCount > 0 && answeredCount < QUESTIONS.length;

    return (
      <section className="quiz-page">
        <div className="container">
          <div className="quiz-shell">
            <motion.div
              className="glass-card quiz-intro-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <span className="eyebrow">
                <Sparkles size={14} aria-hidden="true" />
                PERSONA Discovery Quiz
              </span>

              <h1
                className="section-heading"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 2.75rem)', marginTop: '18px' }}
              >
                Let&apos;s Discover Your Personality.
              </h1>

              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1.05rem',
                  maxWidth: '560px',
                  margin: '0 auto',
                }}
              >
                Answer 16 simple questions honestly. There are no right or wrong answers. Just
                choose what feels most natural to you.
              </p>

              <div className="quiz-stats-row">
                <div className="quiz-stat-box">
                  <HelpCircle
                    size={20}
                    style={{ color: 'var(--accent-pink)', marginBottom: '6px' }}
                    aria-hidden="true"
                  />
                  <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    {QUESTIONS.length} Questions
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    4 per dimension
                  </div>
                </div>

                <div className="quiz-stat-box">
                  <Clock
                    size={20}
                    style={{ color: 'var(--accent-lavender)', marginBottom: '6px' }}
                    aria-hidden="true"
                  />
                  <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    ~3 Minutes
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    At your own pace
                  </div>
                </div>

                <div className="quiz-stat-box">
                  <Compass
                    size={20}
                    style={{ color: 'var(--accent-purple)', marginBottom: '6px' }}
                    aria-hidden="true"
                  />
                  <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                    16 Archetypes
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    Private &amp; local scoring
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                {hasPartialProgress ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary btn-lg"
                      onClick={handleResumeQuiz}
                    >
                      Resume Quiz ({answeredCount}/{QUESTIONS.length})
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-lg"
                      onClick={handleStartFresh}
                    >
                      <RotateCcw size={17} aria-hidden="true" />
                      Start Over
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    onClick={handleStartFresh}
                  >
                    Start Quiz
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                )}
              </div>

              {savedResult && (
                <div style={{ marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Previously completed as{' '}
                  <strong style={{ color: 'var(--text-primary)' }}>
                    {savedResult.archetype?.name}
                  </strong>{' '}
                  •{' '}
                  <Link to="/results" style={{ color: '#FF7EC0', fontWeight: 600 }}>
                    View Saved Result
                  </Link>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="quiz-page">
      <div className="container">
        <div className="quiz-shell">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Progress saves automatically on your device
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleStartFresh}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Restart Quiz
            </button>
          </div>

          <ProgressBar
            currentStep={currentIndex + 1}
            totalSteps={QUESTIONS.length}
            answeredCount={answeredCount}
          />

          <AnimatePresence mode="wait">
            <QuizQuestion
              key={currentQuestion.id}
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              totalQuestions={QUESTIONS.length}
              selectedOptionId={selectedOptionId}
              onSelect={handleSelectOption}
              onPrevious={handlePrevious}
              onNext={handleNext}
              canGoBack={currentIndex > 0}
              isLastQuestion={currentIndex === QUESTIONS.length - 1}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
