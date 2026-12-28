import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  FlaskConical,
  Map,
  RotateCcw,
  Sliders,
  Sparkles,
  Swords,
  Target,
  Trophy,
  User,
  Zap
} from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { flashcards, formulas, units } from '../data/units'
import { badgesList, bossQuiz, memoryMaps, memoryPairs, pyqNumericals } from '../data/arenaData'

const STORAGE_KEY = 'rks_arena_state_v1'

const defaultState = {
  heroName: 'Physics Student',
  heroCode: 'ISC-2027',
  xp: 0,
  flippedCards: [],
  solvedPyqs: [],
  correctQuiz: [],
  memoryWins: 0,
  exploredMaps: [1],
  unitXp: {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    return { ...defaultState, ...JSON.parse(raw) }
  } catch {
    return defaultState
  }
}

function shuffleCards() {
  const deck = memoryPairs.flatMap((pair) => [
    { uid: `${pair.id}-a`, pairId: pair.id, text: pair.term, kind: 'TERM' },
    { uid: `${pair.id}-b`, pairId: pair.id, text: pair.match, kind: 'UNIT' }
  ])
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

const tabs = [
  { id: 'overview', label: 'Hero Hub', icon: User },
  { id: 'flashcards', label: 'Flashcards', icon: BookOpen },
  { id: 'pyq', label: 'PYQ Numericals', icon: Target },
  { id: 'boss', label: 'Boss Quiz', icon: Swords },
  { id: 'match', label: 'Memory Match', icon: Brain },
  { id: 'map', label: 'Memory Map', icon: Map },
  { id: 'lab', label: 'Formula & Lab', icon: FlaskConical }
]

export default function Arena() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialUnit = Math.min(9, Math.max(1, Number(searchParams.get('unit')) || 1))

  const [state, setState] = useState(loadState)
  const [activeTab, setActiveTab] = useState('overview')
  const [activeUnit, setActiveUnit] = useState(initialUnit)
  const [editingHero, setEditingHero] = useState(false)
  const [nameInput, setNameInput] = useState(state.heroName)
  const [codeInput, setCodeInput] = useState(state.heroCode)

  const [cardIndex, setCardIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  const [pyqInput, setPyqInput] = useState('')
  const [pyqFeedback, setPyqFeedback] = useState(null)
  const [showPyqSteps, setShowPyqSteps] = useState(false)

  const [quizIndex, setQuizIndex] = useState(0)
  const [quizChoice, setQuizChoice] = useState(null)

  const [deck, setDeck] = useState(shuffleCards)
  const [flippedUids, setFlippedUids] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [matchMoves, setMatchMoves] = useState(0)
  const [matchLocked, setMatchLocked] = useState(false)
  const timerRef = useRef(null)

  const [simMode, setSimMode] = useState('ohm')
  const [voltage, setVoltage] = useState(12)
  const [resistance, setResistance] = useState(6)
  const [q1, setQ1] = useState(2)
  const [q2, setQ2] = useState(3)
  const [distance, setDistance] = useState(0.3)
  const [focalLength, setFocalLength] = useState(15)
  const [objDist, setObjDist] = useState(30)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      return
    }
  }, [state])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const selectUnit = (unitId) => {
    setActiveUnit(unitId)
    setSearchParams({ unit: String(unitId) })
    setPyqInput('')
    setPyqFeedback(null)
    setShowPyqSteps(false)
    if (!state.exploredMaps.includes(unitId)) {
      setState((prev) => ({
        ...prev,
        exploredMaps: prev.exploredMaps.includes(unitId) ? prev.exploredMaps : [...prev.exploredMaps, unitId]
      }))
    }
  }

  const awardXp = (amount, unitId) => {
    setState((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      unitXp: unitId
        ? { ...prev.unitXp, [unitId]: (prev.unitXp[unitId] || 0) + amount }
        : prev.unitXp
    }))
  }

  const level = Math.floor(state.xp / 100) + 1
  const xpProgress = state.xp % 100
  const unlockedBadges = useMemo(
    () => badgesList.filter((badge) => badge.check(state)),
    [state]
  )

  const chartData = useMemo(
    () =>
      units.map((u) => ({
        name: `U${u.id}`,
        xp: state.unitXp[u.id] || 0
      })),
    [state.unitXp]
  )

  const handleSaveHero = (e) => {
    e.preventDefault()
    setState((prev) => ({
      ...prev,
      heroName: nameInput.trim() || 'Physics Student',
      heroCode: codeInput.trim() || 'ISC-2027'
    }))
    setEditingHero(false)
  }

  const handleFlipCard = () => {
    const nextReveal = !showAnswer
    setShowAnswer(nextReveal)
    if (nextReveal && !state.flippedCards.includes(cardIndex)) {
      setState((prev) => ({
        ...prev,
        xp: prev.xp + 5,
        flippedCards: [...prev.flippedCards, cardIndex],
        unitXp: { ...prev.unitXp, 1: (prev.unitXp[1] || 0) + 5 }
      }))
    }
  }

  const currentPyq = pyqNumericals.find((p) => p.unitId === activeUnit) || pyqNumericals[0]

  const handleCheckPyq = (e) => {
    e.preventDefault()
    const val = parseFloat(pyqInput)
    if (Number.isNaN(val)) {
      setPyqFeedback({ ok: false, text: 'Enter a numeric value first.' })
      return
    }
    const isCorrect = Math.abs(val - currentPyq.answer) <= currentPyq.tolerance
    if (isCorrect) {
      setPyqFeedback({ ok: true, text: `Correct. Answer: ${currentPyq.answer} ${currentPyq.unit}.` })
      if (!state.solvedPyqs.includes(currentPyq.id)) {
        setState((prev) => ({
          ...prev,
          xp: prev.xp + 25,
          solvedPyqs: [...prev.solvedPyqs, currentPyq.id],
          unitXp: {
            ...prev.unitXp,
            [currentPyq.unitId]: (prev.unitXp[currentPyq.unitId] || 0) + 25
          }
        }))
      }
    } else {
      setPyqFeedback({ ok: false, text: 'Not quite. Recheck the formula, units, or open the solution steps.' })
    }
  }

  const currentQuiz = bossQuiz[quizIndex]

  const handleQuizSelect = (idx) => {
    if (quizChoice !== null) return
    setQuizChoice(idx)
    if (idx === currentQuiz.answerIndex && !state.correctQuiz.includes(currentQuiz.id)) {
      setState((prev) => ({
        ...prev,
        xp: prev.xp + 15,
        correctQuiz: [...prev.correctQuiz, currentQuiz.id],
        unitXp: {
          ...prev.unitXp,
          [currentQuiz.unitId]: (prev.unitXp[currentQuiz.unitId] || 0) + 15
        }
      }))
    }
  }

  const handleMatchClick = (card) => {
    if (matchLocked || flippedUids.includes(card.uid) || matchedPairs.includes(card.pairId)) return
    const nextFlipped = [...flippedUids, card.uid]
    setFlippedUids(nextFlipped)
    if (nextFlipped.length === 2) {
      setMatchMoves((m) => m + 1)
      const [firstUid, secondUid] = nextFlipped
      const first = deck.find((c) => c.uid === firstUid)
      const second = deck.find((c) => c.uid === secondUid)
      if (first.pairId === second.pairId) {
        const nextMatched = [...matchedPairs, first.pairId]
        setMatchedPairs(nextMatched)
        setFlippedUids([])
        if (nextMatched.length === memoryPairs.length) {
          setState((prev) => ({ ...prev, memoryWins: prev.memoryWins + 1, xp: prev.xp + 40 }))
        }
      } else {
        setMatchLocked(true)
        timerRef.current = setTimeout(() => {
          setFlippedUids([])
          setMatchLocked(false)
        }, 700)
      }
    }
  }

  const resetMemoryMatch = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setDeck(shuffleCards())
    setFlippedUids([])
    setMatchedPairs([])
    setMatchMoves(0)
    setMatchLocked(false)
  }

  const resetAllProgress = () => {
    if (window.confirm('Reset local Hero ID progress on this device?')) {
      setState(defaultState)
      setNameInput(defaultState.heroName)
      setCodeInput(defaultState.heroCode)
    }
  }

  const currentAmp = voltage / resistance
  const powerWatt = voltage * currentAmp
  const coulombForce = (9e9 * q1 * 1e-6 * q2 * 1e-6) / (distance * distance)
  const isAtFocus = objDist === focalLength
  const imageDist = isAtFocus ? null : (focalLength * objDist) / (objDist - focalLength)
  const magnification = imageDist === null ? null : -imageDist / objDist

  const currentUnitObj = units.find((u) => u.id === activeUnit) || units[0]
  const currentMap = memoryMaps[activeUnit] || memoryMaps[1]
  const activeCard = flashcards[cardIndex]

  return (
    <div className="arena-shell">
      <div className="wrap arena-inner">
        <div className="arena-banner">
          <div>
            <span className="eyebrow light">
              <Zap size={12} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              PHYSICS SUPERHERO ARENA
            </span>
            <h1>{state.heroName}</h1>
            <p className="arena-sub">
              Hero ID: <strong>{state.heroCode}</strong> · Level {level} · {state.xp} XP
            </p>
          </div>
          <div className="arena-xp-box">
            <div className="arena-xp-meta">
              <span>Level {level}</span>
              <span>{xpProgress} / 100 XP</span>
            </div>
            <div className="arena-xp-track">
              <div className="arena-xp-fill" style={{ width: `${xpProgress}%` }} />
            </div>
            <small>{unlockedBadges.length} / {badgesList.length} achievements unlocked</small>
          </div>
        </div>

        <div className="arena-unit-strip" role="navigation" aria-label="Units 1 to 9">
          {units.map((u) => (
            <button
              key={u.id}
              type="button"
              className={activeUnit === u.id ? 'arena-unit-pill active' : 'arena-unit-pill'}
              onClick={() => selectUnit(u.id)}
            >
              U{u.id}
            </button>
          ))}
          <span className="arena-unit-label">{currentUnitObj.title}</span>
        </div>

        <div className="arena-tabs" role="tablist">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={activeTab === id ? 'arena-tab active' : 'arena-tab'}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="arena-grid-two">
            <section className="arena-card">
              <div className="arena-card-head">
                <h2><User size={18} /> Student Hero ID</h2>
                <button
                  type="button"
                  className="arena-ghost-btn"
                  onClick={() => setEditingHero(!editingHero)}
                >
                  {editingHero ? 'Cancel' : 'Edit ID'}
                </button>
              </div>
              {editingHero ? (
                <form onSubmit={handleSaveHero} className="arena-id-form">
                  <div className="field">
                    <label htmlFor="heroName">Hero / Student Name</label>
                    <input
                      id="heroName"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      maxLength={32}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="heroCode">Hero ID Tag</label>
                    <input
                      id="heroCode"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      maxLength={16}
                    />
                  </div>
                  <button type="submit" className="button gold">Save Hero ID</button>
                </form>
              ) : (
                <div className="arena-id-display">
                  <div className="arena-stat-row">
                    <div><span>Flashcards Flipped</span><strong>{state.flippedCards.length} / {flashcards.length}</strong></div>
                    <div><span>PYQs Solved</span><strong>{state.solvedPyqs.length} / {pyqNumericals.length}</strong></div>
                    <div><span>Boss Quiz</span><strong>{state.correctQuiz.length} / {bossQuiz.length}</strong></div>
                    <div><span>Memory Wins</span><strong>{state.memoryWins}</strong></div>
                  </div>
                  <button type="button" className="arena-ghost-btn" onClick={resetAllProgress}>
                    <RotateCcw size={13} /> Reset Local Progress
                  </button>
                </div>
              )}
              <p className="arena-note">Progress saves locally on this browser until student accounts are connected.</p>
            </section>

            <section className="arena-card">
              <div className="arena-card-head">
                <h2><Trophy size={18} /> Achievements</h2>
                <span className="arena-badge-count">{unlockedBadges.length}/{badgesList.length}</span>
              </div>
              <div className="arena-badge-grid">
                {badgesList.map((badge) => {
                  const unlocked = badge.check(state)
                  return (
                    <div key={badge.id} className={unlocked ? 'arena-badge unlocked' : 'arena-badge'}>
                      <Award size={18} />
                      <div>
                        <strong>{badge.title}</strong>
                        <small>{badge.requirement}</small>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="arena-card arena-span-full">
              <div className="arena-card-head">
                <h2><Sparkles size={18} /> XP Earned by Unit (Units 1–9)</h2>
              </div>
              <div style={{ width: '100%', height: 220 }}>
                <ResponsiveContainer>
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                    <Tooltip
                      contentStyle={{ background: '#101B32', border: '1px solid #2b3f66', borderRadius: 8, color: '#fff' }}
                    />
                    <Bar dataKey="xp" fill="#D6AC55" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'flashcards' && (
          <section className="arena-card arena-narrow">
            <div className="arena-card-head">
              <h2><BookOpen size={18} /> Active Recall Flashcards</h2>
              <span className="arena-badge-count">{cardIndex + 1} / {flashcards.length}</span>
            </div>
            <div className="arena-flashcard">
              <span className="eyebrow light">{showAnswer ? 'ANSWER' : 'QUESTION'}</span>
              <h3>{showAnswer ? activeCard.answer : activeCard.question}</h3>
              <button type="button" className="button gold" onClick={handleFlipCard}>
                {showAnswer ? 'Show Question' : 'Reveal Answer (+5 XP)'}
              </button>
            </div>
            <div className="arena-controls">
              <button
                type="button"
                className="arena-outline-btn"
                onClick={() => {
                  setCardIndex((cardIndex - 1 + flashcards.length) % flashcards.length)
                  setShowAnswer(false)
                }}
              >
                <ArrowLeft size={16} /> Previous
              </button>
              <button
                type="button"
                className="arena-outline-btn"
                onClick={() => {
                  setCardIndex((cardIndex + 1) % flashcards.length)
                  setShowAnswer(false)
                }}
              >
                Next <ArrowRight size={16} />
              </button>
            </div>
            <p className="arena-note">Starter flashcard deck from `src/data/units.js`. Expand with teacher-verified unit cards before publishing.</p>
          </section>
        )}

        {activeTab === 'pyq' && (
          <section className="arena-card arena-narrow">
            <div className="arena-card-head">
              <h2><Target size={18} /> Unit {currentPyq.unitId} PYQ Numerical</h2>
              <span className="arena-badge-count">
                {state.solvedPyqs.includes(currentPyq.id) ? 'Solved' : '+25 XP'}
              </span>
            </div>
            <p className="arena-question">{currentPyq.question}</p>
            <form onSubmit={handleCheckPyq} className="arena-pyq-form">
              <input
                type="number"
                step="any"
                placeholder={`Answer in ${currentPyq.unit}`}
                value={pyqInput}
                onChange={(e) => setPyqInput(e.target.value)}
                aria-label="Numerical answer"
              />
              <button type="submit" className="button gold">Check Answer</button>
              <button
                type="button"
                className="arena-outline-btn"
                onClick={() => setShowPyqSteps(!showPyqSteps)}
              >
                {showPyqSteps ? 'Hide Steps' : 'Show Steps'}
              </button>
            </form>
            {pyqFeedback && (
              <div className={pyqFeedback.ok ? 'arena-feedback ok' : 'arena-feedback err'}>
                {pyqFeedback.ok && <CheckCircle2 size={17} />}
                <span>{pyqFeedback.text}</span>
              </div>
            )}
            {showPyqSteps && (
              <div className="arena-steps">
                <strong>Step-by-step derivation:</strong>
                <p>{currentPyq.steps}</p>
              </div>
            )}
            <p className="arena-note">Sample numerical set for Units 1–9. Confirm final questions against official ISC 2027 papers before exam release.</p>
          </section>
        )}

        {activeTab === 'boss' && (
          <section className="arena-card arena-narrow">
            <div className="arena-card-head">
              <h2><Swords size={18} /> Superhero Boss Quiz</h2>
              <span className="arena-badge-count">
                Q{quizIndex + 1}/{bossQuiz.length} · Score {state.correctQuiz.length}
              </span>
            </div>
            <span className="eyebrow light">UNIT {currentQuiz.unitId} CHALLENGE</span>
            <p className="arena-question">{currentQuiz.prompt}</p>
            <div className="arena-quiz-options">
              {currentQuiz.options.map((opt, idx) => {
                let cls = 'arena-quiz-opt'
                if (quizChoice !== null) {
                  if (idx === currentQuiz.answerIndex) cls += ' correct'
                  else if (idx === quizChoice) cls += ' wrong'
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={cls}
                    onClick={() => handleQuizSelect(idx)}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
            {quizChoice !== null && (
              <div className={quizChoice === currentQuiz.answerIndex ? 'arena-feedback ok' : 'arena-feedback err'}>
                <span>{currentQuiz.explanation}</span>
              </div>
            )}
            <div className="arena-controls" style={{ marginTop: 18 }}>
              <button
                type="button"
                className="arena-outline-btn"
                onClick={() => {
                  setQuizIndex((quizIndex - 1 + bossQuiz.length) % bossQuiz.length)
                  setQuizChoice(null)
                }}
              >
                <ArrowLeft size={16} /> Prev
              </button>
              <button
                type="button"
                className="button gold"
                onClick={() => {
                  setQuizIndex((quizIndex + 1) % bossQuiz.length)
                  setQuizChoice(null)
                }}
              >
                Next Challenge <ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}

        {activeTab === 'match' && (
          <section className="arena-card">
            <div className="arena-card-head">
              <h2><Brain size={18} /> Quantum Memory Match</h2>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span className="arena-badge-count">Moves: {matchMoves} · {matchedPairs.length}/{memoryPairs.length}</span>
                <button type="button" className="arena-ghost-btn" onClick={resetMemoryMatch}>
                  <RotateCcw size={13} /> Shuffle
                </button>
              </div>
            </div>
            {matchedPairs.length === memoryPairs.length && (
              <div className="arena-feedback ok" style={{ marginBottom: 18 }}>
                <CheckCircle2 size={17} />
                <span>All pairs matched in {matchMoves} moves. +40 XP awarded.</span>
              </div>
            )}
            <div className="arena-match-grid">
              {deck.map((card) => {
                const isUp = flippedUids.includes(card.uid) || matchedPairs.includes(card.pairId)
                const isMatched = matchedPairs.includes(card.pairId)
                return (
                  <button
                    key={card.uid}
                    type="button"
                    className={`arena-match-card ${isUp ? 'open' : ''} ${isMatched ? 'matched' : ''}`}
                    onClick={() => handleMatchClick(card)}
                  >
                    {isUp ? (
                      <>
                        <small>{card.kind}</small>
                        <strong>{card.text}</strong>
                      </>
                    ) : (
                      <Zap size={20} />
                    )}
                  </button>
                )
              })}
            </div>
          </section>
        )}

        {activeTab === 'map' && (
          <section className="arena-card">
            <div className="arena-card-head">
              <h2> Interactive Memory Map · Unit {activeUnit}</h2>
              <span className="arena-badge-count">{state.exploredMaps.length}/9 Explored</span>
            </div>
            <div className="arena-map-core">{currentMap.core}</div>
            <div className="arena-map-branches">
              {currentMap.branches.map((branch) => (
                <div key={branch.title} className="arena-map-branch">
                  <h3>{branch.title}</h3>
                  <ul>
                    {branch.nodes.map((node) => (
                      <li key={node}>{node}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'lab' && (
          <div className="arena-grid-two">
            <section className="arena-card">
              <div className="arena-card-head">
                <h2><Sliders size={18} /> Interactive Physics Simulator</h2>
              </div>
              <div className="arena-sim-tabs">
                <button type="button" className={simMode === 'ohm' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('ohm')}>Ohm’s Law</button>
                <button type="button" className={simMode === 'coulomb' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('coulomb')}>Coulomb’s Law</button>
                <button type="button" className={simMode === 'lens' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('lens')}>Thin Lens</button>
              </div>

              {simMode === 'ohm' && (
                <div className="arena-sim-body">
                  <label>Voltage (V): <strong>{voltage} V</strong></label>
                  <input type="range" min="1" max="24" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} />
                  <label>Resistance (R): <strong>{resistance} Ω</strong></label>
                  <input type="range" min="1" max="50" value={resistance} onChange={(e) => setResistance(Number(e.target.value))} />
                  <div className="arena-sim-out">
                    <div><span>Current (I = V/R)</span><strong>{currentAmp.toFixed(2)} A</strong></div>
                    <div><span>Power (P = VI)</span><strong>{powerWatt.toFixed(2)} W</strong></div>
                  </div>
                </div>
              )}

              {simMode === 'coulomb' && (
                <div className="arena-sim-body">
                  <label>Charge q₁: <strong>{q1} μC</strong></label>
                  <input type="range" min="1" max="10" value={q1} onChange={(e) => setQ1(Number(e.target.value))} />
                  <label>Charge q₂: <strong>{q2} μC</strong></label>
                  <input type="range" min="1" max="10" value={q2} onChange={(e) => setQ2(Number(e.target.value))} />
                  <label>Distance r: <strong>{distance.toFixed(1)} m</strong></label>
                  <input type="range" min="0.1" max="2" step="0.1" value={distance} onChange={(e) => setDistance(Number(e.target.value))} />
                  <div className="arena-sim-out">
                    <div><span>Force (F = k|q₁q₂|/r²)</span><strong>{coulombForce.toFixed(3)} N</strong></div>
                  </div>
                </div>
              )}

              {simMode === 'lens' && (
                <div className="arena-sim-body">
                  <label>Convex Focal Length (f): <strong>+{focalLength} cm</strong></label>
                  <input type="range" min="5" max="30" value={focalLength} onChange={(e) => setFocalLength(Number(e.target.value))} />
                  <label>Object Distance (|u|): <strong>{objDist} cm</strong></label>
                  <input type="range" min="5" max="60" value={objDist} onChange={(e) => setObjDist(Number(e.target.value))} />
                  <div className="arena-sim-out">
                    {isAtFocus ? (
                      <div><span>Image Position</span><strong>At Infinity</strong></div>
                    ) : (
                      <>
                        <div><span>Image Distance (v)</span><strong>{imageDist > 0 ? `+${imageDist.toFixed(1)}` : imageDist.toFixed(1)} cm</strong></div>
                        <div><span>Magnification (m)</span><strong>{magnification.toFixed(2)}× ({imageDist > 0 ? 'Real, Inverted' : 'Virtual, Erect'})</strong></div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </section>

            <section className="arena-card">
              <div className="arena-card-head">
                <h2><Calculator size={18} /> Formula Reference</h2>
              </div>
              <div className="arena-formula-list">
                {formulas.map((f) => (
                  <div key={f.name} className="arena-formula-item">
                    <strong>{f.name}</strong>
                    <code>{f.formula}</code>
                    <small>{f.note}</small>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}