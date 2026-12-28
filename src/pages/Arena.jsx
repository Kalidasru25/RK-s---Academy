import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  FlaskConical,
  Map,
  MessageCircle,
  RotateCcw,
  Sliders,
  Swords,
  Target,
  Trophy,
  User,
  Zap
} from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { flashcards, formulas, units } from '../data/units'
import { badgesList, bossQuiz, memoryMaps, memoryPairs, pyqNumericals } from '../data/arenaData'

const STORAGE_KEY = 'rks_arena_state_v2'

const defaultState = {
  heroName: 'Physics Student',
  heroCode: 'ISC-2027',
  xp: 0,
  flippedCards: [],
  solvedPyqs: [],
  correctQuiz: [],
  memoryWins: 0,
  exploredMaps: [],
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

function shuffleUnitCards(unitId) {
  const pairs = memoryPairs.filter((pair) => pair.unitId === unitId)
  const deck = pairs.flatMap((pair) => [
    { uid: `${pair.id}-a`, pairId: pair.id, text: pair.term, kind: 'TERM' },
    { uid: `${pair.id}-b`, pairId: pair.id, text: pair.match, kind: 'MATCH' }
  ])
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

const tabs = [
  { id: 'practice', label: 'Flashcards & PYQ Numericals', icon: BookOpen },
  { id: 'boss', label: 'Superhero Boss Quiz', icon: Swords },
  { id: 'match', label: 'Quantum Memory Match', icon: Brain },
  { id: 'map', label: 'Interactive Memory Map', icon: Map },
  { id: 'lab', label: 'Formula & Simulator Lab', icon: FlaskConical },
  { id: 'hub', label: 'Hero Hub', icon: User }
]

const unitDefaultSim = { 1: 'coulomb', 2: 'ohm', 6: 'lens', 7: 'photo', 8: 'bohr' }

export default function Arena() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialUnit = Math.min(9, Math.max(1, Number(searchParams.get('unit')) || 1))

  const [state, setState] = useState(loadState)
  const [activeTab, setActiveTab] = useState('practice')
  const [activeUnit, setActiveUnit] = useState(initialUnit)
  const [editingHero, setEditingHero] = useState(false)
  const [nameInput, setNameInput] = useState(state.heroName)
  const [codeInput, setCodeInput] = useState(state.heroCode)

  const [cardIndex, setCardIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  const [pyqIndex, setPyqIndex] = useState(0)
  const [pyqInput, setPyqInput] = useState('')
  const [pyqFeedback, setPyqFeedback] = useState(null)
  const [showPyqSteps, setShowPyqSteps] = useState(false)

  const [quizIndex, setQuizIndex] = useState(0)
  const [quizChoice, setQuizChoice] = useState(null)

  const [deck, setDeck] = useState(() => shuffleUnitCards(initialUnit))
  const [flippedUids, setFlippedUids] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [matchMoves, setMatchMoves] = useState(0)
  const [matchLocked, setMatchLocked] = useState(false)
  const timerRef = useRef(null)

  const [mapTopicIndex, setMapTopicIndex] = useState(0)

  const [simMode, setSimMode] = useState(unitDefaultSim[initialUnit] || 'ohm')
  const [voltage, setVoltage] = useState(12)
  const [resistance, setResistance] = useState(6)
  const [q1, setQ1] = useState(2)
  const [q2, setQ2] = useState(3)
  const [distance, setDistance] = useState(0.3)
  const [focalLength, setFocalLength] = useState(15)
  const [objDist, setObjDist] = useState(30)
  const [photonEv, setPhotonEv] = useState(4.2)
  const [workFn, setWorkFn] = useState(2.2)
  const [bohrN, setBohrN] = useState(2)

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

  const unitCards = useMemo(() => flashcards.filter((c) => c.unitId === activeUnit), [activeUnit])
  const unitPyqs = useMemo(() => pyqNumericals.filter((p) => p.unitId === activeUnit), [activeUnit])
  const unitQuiz = useMemo(() => bossQuiz.filter((q) => q.unitId === activeUnit), [activeUnit])
  const unitPairs = useMemo(() => memoryPairs.filter((m) => m.unitId === activeUnit), [activeUnit])
  const unitFormulas = useMemo(() => formulas.filter((f) => f.unitId === activeUnit), [activeUnit])

  const currentUnitObj = units.find((u) => u.id === activeUnit) || units[0]
  const currentMap = memoryMaps[activeUnit] || memoryMaps[1]
  const currentTopic = currentMap.topics[mapTopicIndex] || currentMap.topics[0]
  const activeCard = unitCards[cardIndex] || unitCards[0]
  const currentPyq = unitPyqs[pyqIndex] || unitPyqs[0]
  const currentQuiz = unitQuiz[quizIndex] || unitQuiz[0]

  const markMapExplored = (unitId) => {
    setState((prev) =>
      prev.exploredMaps.includes(unitId)
        ? prev
        : { ...prev, exploredMaps: [...prev.exploredMaps, unitId] }
    )
  }

  const selectUnit = (unitId) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setActiveUnit(unitId)
    setSearchParams({ unit: String(unitId) })
    setCardIndex(0)
    setShowAnswer(false)
    setPyqIndex(0)
    setPyqInput('')
    setPyqFeedback(null)
    setShowPyqSteps(false)
    setQuizIndex(0)
    setQuizChoice(null)
    setDeck(shuffleUnitCards(unitId))
    setFlippedUids([])
    setMatchedPairs([])
    setMatchMoves(0)
    setMatchLocked(false)
    setMapTopicIndex(0)
    if (unitDefaultSim[unitId]) setSimMode(unitDefaultSim[unitId])
    if (activeTab === 'map') markMapExplored(unitId)
  }

  const switchTab = (tabId) => {
    setActiveTab(tabId)
    if (tabId === 'map') markMapExplored(activeUnit)
  }

  const level = Math.floor(state.xp / 100) + 1
  const xpProgress = state.xp % 100
  const unlockedBadges = useMemo(() => badgesList.filter((b) => b.check(state)), [state])
  const chartData = useMemo(() => units.map((u) => ({ name: `U${u.id}`, xp: state.unitXp[u.id] || 0 })), [state.unitXp])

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
    if (nextReveal && activeCard && !state.flippedCards.includes(activeCard.id)) {
      setState((prev) => ({
        ...prev,
        xp: prev.xp + 5,
        flippedCards: [...prev.flippedCards, activeCard.id],
        unitXp: { ...prev.unitXp, [activeUnit]: (prev.unitXp[activeUnit] || 0) + 5 }
      }))
    }
  }

  const handleCheckPyq = (e) => {
    e.preventDefault()
    const val = parseFloat(pyqInput)
    if (Number.isNaN(val)) {
      setPyqFeedback({ ok: false, text: 'Enter a numeric value first.' })
      return
    }
    const isCorrect = Math.abs(val - currentPyq.answer) <= currentPyq.tolerance
    if (isCorrect) {
      setPyqFeedback({ ok: true, text: `Correct! Answer: ${currentPyq.answer} ${currentPyq.unit}.` })
      if (!state.solvedPyqs.includes(currentPyq.id)) {
        setState((prev) => ({
          ...prev,
          xp: prev.xp + 25,
          solvedPyqs: [...prev.solvedPyqs, currentPyq.id],
          unitXp: { ...prev.unitXp, [activeUnit]: (prev.unitXp[activeUnit] || 0) + 25 }
        }))
      }
    } else {
      setPyqFeedback({ ok: false, text: 'Not quite. Recheck the formula, units, or tap Show Steps.' })
    }
  }

  const handleQuizSelect = (idx) => {
    if (quizChoice !== null) return
    setQuizChoice(idx)
    if (idx === currentQuiz.answerIndex && !state.correctQuiz.includes(currentQuiz.id)) {
      setState((prev) => ({
        ...prev,
        xp: prev.xp + 15,
        correctQuiz: [...prev.correctQuiz, currentQuiz.id],
        unitXp: { ...prev.unitXp, [activeUnit]: (prev.unitXp[activeUnit] || 0) + 15 }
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
        if (nextMatched.length === unitPairs.length) {
          setState((prev) => ({
            ...prev,
            memoryWins: prev.memoryWins + 1,
            xp: prev.xp + 40,
            unitXp: { ...prev.unitXp, [activeUnit]: (prev.unitXp[activeUnit] || 0) + 40 }
          }))
        }
      } else {
        setMatchLocked(true)
        timerRef.current = setTimeout(() => {
          setFlippedUids([])
          setMatchLocked(false)
        }, 650)
      }
    }
  }

  const resetMemoryMatch = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setDeck(shuffleUnitCards(activeUnit))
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

  const whatsappText = `Hi RK Sir! I am ${state.heroName} (${state.heroCode}) studying Unit ${activeUnit}: ${currentUnitObj.title}. Progress: Level ${level}, ${state.xp} XP, ${state.solvedPyqs.length} PYQs & ${state.correctQuiz.length} Boss Qs done. I need doubt clearance / ISC 2027 guidance.`
  const whatsappUrl = `https://wa.me/919947734287?text=${encodeURIComponent(whatsappText)}`

  const currentAmp = voltage / resistance
  const powerWatt = voltage * currentAmp
  const coulombForce = (9e9 * q1 * 1e-6 * q2 * 1e-6) / (distance * distance)
  const isAtFocus = objDist === focalLength
  const imageDist = isAtFocus ? null : (focalLength * objDist) / (objDist - focalLength)
  const magnification = imageDist === null ? null : -imageDist / objDist
  const kMax = Math.max(0, photonEv - workFn)
  const bohrEnergy = -13.6 / (bohrN * bohrN)
  const bohrRadius = 0.53 * bohrN * bohrN

  return (
    <div className="arena-shell">
      <div className="wrap arena-inner">
        <div className="arena-top-bar">
          <div>
            <span className="eyebrow light">CISCE ISC CLASS 12 PHYSICS (CODE 861) • 2027 SYLLABUS</span>
            <h1>Select Unit (Unit 1 Flagship Pack → Unit 9)</h1>
          </div>
          <span className="arena-marks-pill">{currentUnitObj.marksLabel}</span>
        </div>

        <div className="arena-unit-grid" role="navigation" aria-label="Units 1 to 9">
          {units.map((u) => (
            <button
              key={u.id}
              type="button"
              className={activeUnit === u.id ? 'arena-unit-card active' : 'arena-unit-card'}
              onClick={() => selectUnit(u.id)}
            >
              <span className="arena-unit-num">UNIT {String(u.id).padStart(2, '0')}</span>
              <strong>{u.shortTitle}</strong>
              {u.deepPyq && <span className="arena-deep-tag">★ {u.badge}</span>}
            </button>
          ))}
        </div>

        <div className="arena-banner">
          <div className="arena-banner-copy">
            <span className="arena-boss-label">UNIT {String(activeUnit).padStart(2, '0')} • Boss: {currentUnitObj.boss}</span>
            <h2>{currentUnitObj.title}</h2>
            <p className="arena-sub">{currentUnitObj.focusLine}</p>
            <div className="arena-count-row">
              <span className="arena-meta-pill"><BookOpen size={13} /> {unitCards.length} Cards</span>
              <span className="arena-meta-pill"><Target size={13} /> {unitPyqs.length} PYQs</span>
              <span className="arena-meta-pill"><Swords size={13} /> {unitQuiz.length} Boss Qs</span>
              <span className="arena-meta-pill"><Brain size={13} /> {unitPairs.length} Pairs</span>
            </div>
          </div>
          <div className="arena-xp-box">
            <div className="arena-xp-meta">
              <strong>Level {level}</strong>
              <span>{xpProgress} / 100 XP</span>
            </div>
            <div className="arena-xp-track">
              <div className="arena-xp-fill" style={{ width: `${xpProgress}%` }} />
            </div>
            <small>{unlockedBadges.length} / {badgesList.length} achievements unlocked</small>
          </div>
        </div>

        <div className="arena-tabs" role="tablist">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              className={activeTab === id ? 'arena-tab active' : 'arena-tab'}
              onClick={() => switchTab(id)}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="arena-ask-btn">
            <MessageCircle size={15} /> Submit Data &amp; Ask RK Sir
          </a>
        </div>

        {activeTab === 'practice' && (
          <div className="arena-grid-two">
            <section className="arena-card">
              <div className="arena-card-head">
                <h2><BookOpen size={18} /> Unit {activeUnit} Flashcards</h2>
                <span className="arena-badge-count">{cardIndex + 1} / {unitCards.length}</span>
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
                    setCardIndex((cardIndex - 1 + unitCards.length) % unitCards.length)
                    setShowAnswer(false)
                  }}
                >
                  <ArrowLeft size={15} /> Prev Card
                </button>
                <button
                  type="button"
                  className="arena-outline-btn"
                  onClick={() => {
                    setCardIndex((cardIndex + 1) % unitCards.length)
                    setShowAnswer(false)
                  }}
                >
                  Next Card <ArrowRight size={15} />
                </button>
              </div>
            </section>

            <section className="arena-card">
              <div className="arena-card-head">
                <h2><Target size={18} /> Unit {activeUnit} PYQ Numericals</h2>
                <span className="arena-badge-count">
                  Q{pyqIndex + 1}/{unitPyqs.length} • {state.solvedPyqs.includes(currentPyq.id) ? 'Solved' : '+25 XP'}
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
                <button type="submit" className="button gold">Check</button>
                <button type="button" className="arena-outline-btn" onClick={() => setShowPyqSteps(!showPyqSteps)}>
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
                  <strong>Worked solution:</strong>
                  <p>{currentPyq.steps}</p>
                </div>
              )}
              <div className="arena-controls">
                <button
                  type="button"
                  className="arena-outline-btn"
                  onClick={() => {
                    setPyqIndex((pyqIndex - 1 + unitPyqs.length) % unitPyqs.length)
                    setPyqInput('')
                    setPyqFeedback(null)
                    setShowPyqSteps(false)
                  }}
                >
                  <ArrowLeft size={15} /> Prev PYQ
                </button>
                <button
                  type="button"
                  className="arena-outline-btn"
                  onClick={() => {
                    setPyqIndex((pyqIndex + 1) % unitPyqs.length)
                    setPyqInput('')
                    setPyqFeedback(null)
                    setShowPyqSteps(false)
                  }}
                >
                  Next PYQ <ArrowRight size={15} />
                </button>
              </div>
              <p className="arena-note">Direct formula-substitution set for self-study (~25% foundational recall target). Confirm final questions against official ISC 2027 papers.</p>
            </section>
          </div>
        )}

        {activeTab === 'boss' && (
          <section className="arena-card arena-narrow">
            <div className="arena-card-head">
              <h2><Swords size={18} /> Unit {activeUnit} • {currentUnitObj.boss}</h2>
              <span className="arena-badge-count">
                Q{quizIndex + 1}/{unitQuiz.length} • Total Solved {state.correctQuiz.length}/{bossQuiz.length}
              </span>
            </div>
            <span className="eyebrow light">UNIT {activeUnit} CHALLENGE</span>
            <p className="arena-question">{currentQuiz.prompt}</p>
            <div className="arena-quiz-options">
              {currentQuiz.options.map((opt, idx) => {
                let cls = 'arena-quiz-opt'
                if (quizChoice !== null) {
                  if (idx === currentQuiz.answerIndex) cls += ' correct'
                  else if (idx === quizChoice) cls += ' wrong'
                }
                return (
                  <button key={opt} type="button" className={cls} onClick={() => handleQuizSelect(idx)}>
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
            <div className="arena-controls">
              <button
                type="button"
                className="arena-outline-btn"
                onClick={() => {
                  setQuizIndex((quizIndex - 1 + unitQuiz.length) % unitQuiz.length)
                  setQuizChoice(null)
                }}
              >
                <ArrowLeft size={16} /> Prev
              </button>
              <button
                type="button"
                className="button gold"
                onClick={() => {
                  setQuizIndex((quizIndex + 1) % unitQuiz.length)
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
              <h2><Brain size={18} /> Unit {activeUnit} Quantum Memory Match</h2>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="arena-badge-count">Moves: {matchMoves} • {matchedPairs.length}/{unitPairs.length}</span>
                <button type="button" className="arena-ghost-btn" onClick={resetMemoryMatch}>
                  <RotateCcw size={13} /> Shuffle
                </button>
              </div>
            </div>
            {matchedPairs.length === unitPairs.length && (
              <div className="arena-feedback ok" style={{ marginBottom: 18 }}>
                <CheckCircle2 size={17} />
                <span>Unit {activeUnit} pairs matched in {matchMoves} moves! +40 XP awarded.</span>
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
          <div className="arena-map-split">
            <div className="arena-map-list">
              {currentMap.topics.map((topic, idx) => (
                <button
                  key={topic.id}
                  type="button"
                  className={mapTopicIndex === idx ? 'arena-map-item active' : 'arena-map-item'}
                  onClick={() => {
                    setMapTopicIndex(idx)
                    markMapExplored(activeUnit)
                  }}
                >
                  <strong>{topic.title}</strong>
                  <span>{topic.formula}</span>
                </button>
              ))}
              <div className="arena-note">Explored maps: {state.exploredMaps.length} / 9 units</div>
            </div>

            <section className="arena-card arena-map-detail">
              <div className="arena-card-head">
                <h2> {currentTopic.title}</h2>
                <span className="arena-badge-count">Unit {activeUnit}</span>
              </div>
              <div className="arena-formula-hero">
                <Zap size={16} />
                <span>{currentTopic.formula}</span>
              </div>
              <p className="arena-map-summary">{currentTopic.summary}</p>
              <div className="arena-chip-row">
                {currentTopic.chips.map((chip) => (
                  <span key={chip} className="arena-chip">✦ {chip}</span>
                ))}
              </div>
              <div className="arena-trap-box">
                <AlertTriangle size={17} />
                <div>
                  <strong>CISCE Examiner Trap Alert:</strong> {currentTopic.trap}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'lab' && (
          <div className="arena-grid-two">
            <section className="arena-card">
              <div className="arena-card-head">
                <h2><Sliders size={18} /> Interactive Physics Lab</h2>
              </div>
              <div className="arena-sim-tabs">
                <button type="button" className={simMode === 'coulomb' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('coulomb')}>Coulomb’s Law</button>
                <button type="button" className={simMode === 'ohm' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('ohm')}>Ohm’s Law</button>
                <button type="button" className={simMode === 'lens' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('lens')}>Thin Lens</button>
                <button type="button" className={simMode === 'photo' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('photo')}>Photoelectric</button>
                <button type="button" className={simMode === 'bohr' ? 'arena-unit-pill active' : 'arena-unit-pill'} onClick={() => setSimMode('bohr')}>Bohr Atom</button>
              </div>

              {simMode === 'coulomb' && (
                <div className="arena-sim-body">
                  <label>Charge q₁: {q1} μC <input type="range" min="1" max="10" value={q1} onChange={(e) => setQ1(Number(e.target.value))} /></label>
                  <label>Charge q₂: {q2} μC <input type="range" min="1" max="10" value={q2} onChange={(e) => setQ2(Number(e.target.value))} /></label>
                  <label>Distance r: {distance.toFixed(2)} m <input type="range" min="0.1" max="1" step="0.05" value={distance} onChange={(e) => setDistance(Number(e.target.value))} /></label>
                  <div className="arena-sim-out">
                    <div><span>Force F</span><br /><strong>{coulombForce.toFixed(2)} N</strong></div>
                  </div>
                </div>
              )}

              {simMode === 'ohm' && (
                <div className="arena-sim-body">
                  <label>Voltage V: {voltage} V <input type="range" min="1" max="24" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} /></label>
                  <label>Resistance R: {resistance} Ω <input type="range" min="1" max="20" value={resistance} onChange={(e) => setResistance(Number(e.target.value))} /></label>
                  <div className="arena-sim-out">
                    <div><span>Current I</span><br /><strong>{currentAmp.toFixed(2)} A</strong></div>
                    <div><span>Power P</span><br /><strong>{powerWatt.toFixed(2)} W</strong></div>
                  </div>
                </div>
              )}

              {simMode === 'lens' && (
                <div className="arena-sim-body">
                  <label>Focal length f: {focalLength} cm <input type="range" min="5" max="30" value={focalLength} onChange={(e) => setFocalLength(Number(e.target.value))} /></label>
                  <label>Object distance |u|: {objDist} cm <input type="range" min="10" max="60" value={objDist} onChange={(e) => setObjDist(Number(e.target.value))} /></label>
                  <div className="arena-sim-out">
                    <div><span>Image v</span><br /><strong>{isAtFocus ? '∞ (Focus)' : `${imageDist.toFixed(1)} cm`}</strong></div>
                    <div><span>Mag m</span><br /><strong>{isAtFocus ? '—' : magnification.toFixed(2)}</strong></div>
                  </div>
                </div>
              )}

              {simMode === 'photo' && (
                <div className="arena-sim-body">
                  <label>Photon energy hν: {photonEv.toFixed(1)} eV <input type="range" min="1" max="8" step="0.1" value={photonEv} onChange={(e) => setPhotonEv(Number(e.target.value))} /></label>
                  <label>Work function φ₀: {workFn.toFixed(1)} eV <input type="range" min="1" max="5" step="0.1" value={workFn} onChange={(e) => setWorkFn(Number(e.target.value))} /></label>
                  <div className="arena-sim-out">
                    <div><span>K_max</span><br /><strong>{photonEv >= workFn ? `${kMax.toFixed(2)} eV` : 'No emission'}</strong></div>
                    <div><span>Stopping V₀</span><br /><strong>{photonEv >= workFn ? `${kMax.toFixed(2)} V` : '0 V'}</strong></div>
                  </div>
                </div>
              )}

              {simMode === 'bohr' && (
                <div className="arena-sim-body">
                  <label>Orbit level n: {bohrN} <input type="range" min="1" max="6" step="1" value={bohrN} onChange={(e) => setBohrN(Number(e.target.value))} /></label>
                  <div className="arena-sim-out">
                    <div><span>Energy E_n</span><br /><strong>{bohrEnergy.toFixed(2)} eV</strong></div>
                    <div><span>Radius r_n</span><br /><strong>{bohrRadius.toFixed(2)} Å</strong></div>
                  </div>
                </div>
              )}
            </section>

            <section className="arena-card">
              <div className="arena-card-head">
                <h2><FlaskConical size={18} /> Unit {activeUnit} Formula Sheet</h2>
                <span className="arena-badge-count">{unitFormulas.length} Key Formulas</span>
              </div>
              <div className="arena-formula-list">
                {unitFormulas.map((f) => (
                  <div key={f.name} className="arena-formula-item">
                    <div>
                      <strong>{f.name}</strong>
                      <small>{f.note}</small>
                    </div>
                    <code>{f.formula}</code>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'hub' && (
          <div className="arena-grid-two">
            <section className="arena-card">
              <div className="arena-card-head">
                <h2><User size={18} /> Student Hero ID</h2>
                <button type="button" className="arena-ghost-btn" onClick={() => setEditingHero(!editingHero)}>
                  {editingHero ? 'Cancel' : 'Edit ID'}
                </button>
              </div>
              {editingHero ? (
                <form onSubmit={handleSaveHero} className="arena-id-form">
                  <div className="field">
                    <label>Student Name</label>
                    <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Batch / Code</label>
                    <input value={codeInput} onChange={(e) => setCodeInput(e.target.value)} />
                  </div>
                  <button type="submit" className="button gold">Save Hero ID</button>
                </form>
              ) : (
                <div className="arena-id-display">
                  <div>
                    <h3>{state.heroName}</h3>
                    <p>{state.heroCode} • Level {level} • {state.xp} XP</p>
                  </div>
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
              <p className="arena-note">Progress saves locally in this browser. Use “Submit Data &amp; Ask RK Sir” to send your summary on WhatsApp (+91 99477 34287).</p>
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
                        <span>{badge.requirement}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="arena-card arena-span-full">
              <div className="arena-card-head">
                <h2>XP by Unit (U1–U9)</h2>
                <span className="arena-badge-count">Total {state.xp} XP</span>
              </div>
              <div style={{ width: '100%', height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ background: '#101B32', border: '1px solid #D6AC55', color: '#fff' }} />
                    <Bar dataKey="xp" fill="#D6AC55" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}