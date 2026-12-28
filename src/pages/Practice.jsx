
import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  BookOpen,
  Brain,
  Target
} from 'lucide-react'
import { flashcards } from '../data/units'

export default function Practice() {
  const [index, setIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [selected, setSelected] = useState(null)
  const [known, setKnown] = useState([])
  const [review, setReview] = useState([])

  const card = flashcards[index]
  const total = flashcards.length

  const next = () => {
    setIndex((index + 1) % total)
    setShowAnswer(false)
  }

  const prev = () => {
    setIndex((index - 1 + total) % total)
    setShowAnswer(false)
  }

  const markKnown = () => {
    setKnown(prev =>
      prev.includes(index) ? prev : [...prev, index]
    )
    setReview(prev => prev.filter(item => item !== index))
  }

  const markReview = () => {
    setReview(prev =>
      prev.includes(index) ? prev : [...prev, index]
    )
    setKnown(prev => prev.filter(item => item !== index))
  }

  const resetProgress = () => {
    setKnown([])
    setReview([])
    setIndex(0)
    setShowAnswer(false)
    setSelected(null)
  }

  if (!total) {
    return (
      <div className="page wrap narrow">
        <h1>No flashcards available</h1>
        <p>Add flashcards to your learning library to begin.</p>
      </div>
    )
  }

  const progress = Math.round((known.length / total) * 100)

  return (
    <div className="page wrap narrow">

      <div className="page-heading">
        <div>
          <span className="eyebrow">PRACTICE CENTRE</span>
          <h1>Learn through active recall</h1>
          <p>
            Test your understanding, revise important concepts
            and track your learning progress.
          </p>
        </div>
      </div>

      {/* Learning statistics */}
      <section className="stats-grid">
        <div className="stat-card">
          <BookOpen size={20} />
          <p>Total cards</p>
          <h2>{total}</h2>
        </div>

        <div className="stat-card">
          <CheckCircle2 size={20} />
          <p>Known</p>
          <h2>{known.length}</h2>
        </div>

        <div className="stat-card">
          <Brain size={20} />
          <p>Needs revision</p>
          <h2>{review.length}</h2>
        </div>
      </section>

      {/* Progress */}
      <section className="progress-section">
        <div className="progress-heading">
          <span>Learning progress</span>
          <strong>{progress}%</strong>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Flashcards */}
      <section className="practice-panel">

        <div className="practice-meta">
          <span>FLASHCARDS · ISC PHYSICS</span>
          <span>{index + 1} / {total}</span>
        </div>

        <div className="flashcard">
          <span className="eyebrow">
            {showAnswer ? 'ANSWER' : 'QUESTION'}
          </span>

          <h2>
            {showAnswer ? card.answer : card.question}
          </h2>

          <button
            className="button primary"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            {showAnswer ? 'Show question' : 'Reveal answer'}
          </button>
        </div>

        {showAnswer && (
          <div className="flashcard-rating">
            <p>How well did you know this?</p>

            <div className="practice-controls">
              <button
                className="button secondary"
                onClick={markReview}
              >
                Needs revision
              </button>

              <button
                className="button primary"
                onClick={markKnown}
              >
                <CheckCircle2 size={16} />
                I know this
              </button>
            </div>
          </div>
        )}

        <div className="practice-controls">
          <button
            className="button secondary"
            onClick={prev}
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          <button
            className="button primary"
            onClick={next}
          >
            Next card
            <ArrowRight size={16} />
          </button>
        </div>

      </section>

      {/* Quick check */}
      <section className="quiz-box">
        <div>
          <span className="eyebrow">QUICK CHECK</span>
          <h2>Which is the SI unit of electric charge?</h2>
        </div>

        <div className="answer-options">
          {['Ampere', 'Coulomb', 'Volt', 'Ohm'].map(option => (
            <button
              key={option}
              className={
                selected === option
                  ? 'answer-option selected'
                  : 'answer-option'
              }
              onClick={() => setSelected(option)}
            >
              {option}
            </button>
          ))}
        </div>

        {selected && (
          <p className={
            selected === 'Coulomb' ? 'feedback correct' : 'feedback'
          }>
            {selected === 'Coulomb'
              ? 'Correct! Electric charge is measured in coulombs (C).'
              : 'Not quite. Try again: the SI unit of electric charge is the coulomb.'}
          </p>
        )}

        <button
          className="reset-button"
          onClick={() => setSelected(null)}
        >
          <RotateCcw size={15} />
          Reset answer
        </button>
      </section>

      {/* Reset learning progress */}
      <button
        className="reset-button"
        onClick={resetProgress}
      >
        <RotateCcw size={15} />
        Reset learning session
      </button>

      <p className="disclaimer">
        These are starter examples, not a complete or verified
        examination question bank. Learning progress is currently
        stored only in the active page session.
      </p>

    </div>
  )
}
