
import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'

// ------------------------------------
// SHARED PAW ICON
// ------------------------------------

function Paw({ className = '' }) {
  return (
    <svg viewBox="0 0 60 60" fill="currentColor" className={className}>
      <ellipse cx="30" cy="39" rx="15" ry="12" />
      <ellipse cx="12" cy="24" rx="6" ry="9" transform="rotate(-25 12 24)" />
      <ellipse cx="25" cy="13" rx="6" ry="9" />
      <ellipse cx="39" cy="13" rx="6" ry="9" />
      <ellipse cx="50" cy="25" rx="6" ry="9" transform="rotate(25 50 25)" />
    </svg>
  )
}

// ------------------------------------
// ARCADE GAME DATA
// ------------------------------------

const arcadeGames = [
  {
    id: 'memory',
    number: '01',
    title: 'Kitty Memory Match',
    description: 'Flip the cards and find matching kitty pairs.',
    label: 'MEMORY GAME',
    color: '#E8D7DF',
    accent: '#95666A',
  },
  {
    id: 'mouse',
    number: '02',
    title: 'Catch the Mouse',
    description: 'Catch the little mouse before time runs out.',
    label: 'REACTION GAME',
    color: '#E9DFC9',
    accent: '#A77B69',
  },
  {
    id: 'find',
    number: '03',
    title: 'Find the Kitty',
    description: 'Look carefully and find the matching cat.',
    label: 'FINDING GAME',
    color: '#DDE5D9',
    accent: '#557363',
  },
  {
    id: 'puzzle',
    number: '04',
    title: 'The Great Cat Puzzle',
    description: 'Fit all the sleepy cats onto the board.',
    label: 'PUZZLE GAME',
    color: '#F5DED3',
    accent: '#C77F7D',
  },
]

// ------------------------------------
// ARCADE HOME
// ------------------------------------

function ArcadeHome({ onSelect }) {
  return (
    <main className="min-h-screen bg-[#FAF3EF] text-[#263F35]">
      <Navbar />

      <section className="px-5 pb-10 pt-16 text-center md:pt-24">
        <p className="text-xs tracking-[0.35em] text-[#95666A]">
          PAWBERRY • A LITTLE SPACE FOR A LOT OF FUN
        </p>

        <h1 className="mt-5 font-serif text-5xl font-semibold italic md:text-7xl">
          The Cat <span className="text-[#E9A18F]">Arcade</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#8B7770] md:text-base">
          A playful little corner filled with games, curious kitties
          and plenty of mischief. Pick your favourite!
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid gap-5 sm:grid-cols-2">
          {arcadeGames.map(game => (
            <button
              key={game.id}
              onClick={() => onSelect(game.id)}
              className="group overflow-hidden rounded-[28px] border border-[#E9D2CE] bg-[#FFF9F5] text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className="relative flex h-48 items-center justify-center overflow-hidden"
                style={{ backgroundColor: game.color }}
              >
                <span
                  className="font-serif text-8xl font-bold italic opacity-20 transition duration-300 group-hover:scale-110"
                  style={{ color: game.accent }}
                >
                  {game.number}
                </span>

                <div className="absolute bottom-5 right-6">
                  <Paw className="h-12 w-12" />
                </div>
              </div>

              <div className="p-6">
                <p
                  className="text-[10px] font-semibold tracking-[0.2em]"
                  style={{ color: game.accent }}
                >
                  {game.label}
                </p>

                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#80585E]">
                  {game.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#8B7770]">
                  {game.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-[#557363]">
                    PLAY GAME
                  </span>
                  <span className="text-xl transition group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  )
}

// ------------------------------------
// KITTY MEMORY MATCH
// ------------------------------------

const kittyPairs = [
  { id: 1, name: 'Midnight', color: '#39363D', inner: '#F1E6E8' },
  { id: 2, name: 'Pumpkin', color: '#E9A42C', inner: '#FFF0D5' },
  { id: 3, name: 'Cloud', color: '#AAA8BB', inner: '#F2EFF8' },
  { id: 4, name: 'Cocoa', color: '#A77B69', inner: '#F4E5DC' },
  { id: 5, name: 'Snowball', color: '#E8E2D9', inner: '#FFF9F1' },
  { id: 6, name: 'Misty', color: '#8D91A8', inner: '#ECECF6' },
  { id: 7, name: 'Ginger', color: '#D88B36', inner: '#FFF0D5' },
  { id: 8, name: 'Oreo', color: '#55515A', inner: '#F4F0E9' },
]

function createMemoryDeck() {
  return [...kittyPairs, ...kittyPairs]
    .map((kitty, index) => ({ ...kitty, cardId: index }))
    .sort(() => Math.random() - 0.5)
}

function MemoryCat({ color, inner }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <path
        d="M20 42 L17 10 L39 27 Q50 22 61 27 L83 10 L80 44 Q91 58 83 76 Q73 94 50 94 Q27 94 17 76 Q9 58 20 42Z"
        fill={color}
        stroke="#443A3A"
        strokeWidth="3"
      />
      <path d="M23 29 L21 17 L34 29Z" fill={inner} />
      <path d="M77 29 L79 17 L66 29Z" fill={inner} />
      <ellipse cx="35" cy="57" rx="4" ry="5" fill="#443A3A" />
      <ellipse cx="65" cy="57" rx="4" ry="5" fill="#443A3A" />
      <path d="M46 68 Q50 73 54 68" fill="none" stroke="#443A3A" strokeWidth="2.5" />
      <path d="M45 64 L50 68 L55 64Z" fill="#C77F7D" />
      <path d="M37 68 L16 64 M37 73 L17 76 M63 68 L84 64 M63 73 L83 76" stroke="#443A3A" strokeWidth="1.5" fill="none" />
      <circle cx="27" cy="67" r="4" fill="#E9A18F" opacity=".65" />
      <circle cx="73" cy="67" r="4" fill="#E9A18F" opacity=".65" />
    </svg>
  )
}

function KittyMemoryMatch({ onBack }) {
  const [cards, setCards] = useState(createMemoryDeck)
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedCards, setMatchedCards] = useState([])
  const [moves, setMoves] = useState(0)

  const won = matchedCards.length === 16

  useEffect(() => {
    if (flippedCards.length !== 2) return

    const [firstId, secondId] = flippedCards
    const firstCard = cards.find(card => card.cardId === firstId)
    const secondCard = cards.find(card => card.cardId === secondId)

    const isMatch = firstCard.id === secondCard.id

    const timer = setTimeout(() => {
      if (isMatch) {
        setMatchedCards(previous => [...previous, firstId, secondId])
      }

      setFlippedCards([])
    }, isMatch ? 450 : 900)

    return () => clearTimeout(timer)
  }, [flippedCards, cards])

  const flipCard = card => {
    if (
      flippedCards.length === 2 ||
      flippedCards.includes(card.cardId) ||
      matchedCards.includes(card.cardId)
    ) return

    setFlippedCards(previous => [...previous, card.cardId])

    if (flippedCards.length === 1) {
      setMoves(previous => previous + 1)
    }
  }

  const restartGame = () => {
    setCards(createMemoryDeck())
    setFlippedCards([])
    setMatchedCards([])
    setMoves(0)
  }

  return (
    <main className="min-h-screen bg-[#FAF3EF] text-[#263F35]">
      <Navbar />

      <section className="px-5 pb-8 pt-12 text-center md:pt-16">
        <p className="text-xs tracking-[0.35em] text-[#95666A]">
          PAWBERRY • A LITTLE GAME OF MEMORY
        </p>

        <h1 className="mt-4 font-serif text-4xl font-semibold italic md:text-6xl">
          Kitty Memory <span className="text-[#E9A18F]">Match</span>
        </h1>

        <p className="mt-3 text-sm text-[#8B7770]">
          Find all eight matching kitty pairs!
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E9D2CE] bg-[#FFF9F5] p-4 sm:px-6">
          <div>
            <p className="text-[10px] font-semibold tracking-widest text-[#95666A]">YOUR MOVES</p>
            <p className="mt-1 text-2xl font-semibold">{moves}</p>
          </div>

          <div className="text-center">
            <p className="text-[10px] font-semibold tracking-widest text-[#95666A]">PAIRS FOUND</p>
            <p className="mt-1 text-2xl font-semibold">{matchedCards.length / 2} / 8</p>
          </div>

          <button
            onClick={restartGame}
            className="rounded-full bg-[#263F35] px-5 py-3 text-xs font-semibold tracking-widest text-white"
          >
            RESTART
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3 sm:gap-5">
          {cards.map(card => {
            const isFlipped = flippedCards.includes(card.cardId)
            const isMatched = matchedCards.includes(card.cardId)
            const isVisible = isFlipped || isMatched

            return (
              <button
                key={card.cardId}
                onClick={() => flipCard(card)}
                disabled={isVisible || flippedCards.length === 2 || won}
                className="aspect-square rounded-2xl outline-none transition hover:-translate-y-1 sm:rounded-3xl"
                style={{ perspective: '800px' }}
              >
                <div
                  className="relative h-full w-full transition-transform duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: isVisible ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-[#E9D2CE] bg-[#F2DFD9] sm:rounded-3xl"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <Paw className="h-9 w-9 text-[#A77F6B]" />
                  </div>

                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#E9D2CE] bg-[#FFF9F5] p-2 sm:rounded-3xl"
                    style={{
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                  >
                    <div className="h-4/5 w-full rounded-xl p-1" style={{ backgroundColor: card.inner }}>
                      <MemoryCat color={card.color} inner={card.inner} />
                    </div>
                    <span className="mt-1 text-[9px] font-semibold text-[#80585E] sm:text-xs">
                      {card.name}
                    </span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {won && (
          <div className="mt-8 rounded-[28px] border border-[#E9D2CE] bg-[#FFF9F5] p-8 text-center">
            <Paw className="mx-auto h-14 w-14 text-[#A77F6B]" />
            <h2 className="mt-4 font-serif text-3xl font-semibold italic text-[#80585E]">
              You found them all!
            </h2>
            <p className="mt-3 text-sm text-[#8B7770]">
              Completed in {moves} moves!
            </p>
            <button
              onClick={restartGame}
              className="mt-6 rounded-full bg-[#263F35] px-8 py-4 text-xs font-semibold tracking-widest text-white"
            >
              PLAY AGAIN
            </button>
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="rounded-full border border-[#E9D2CE] bg-white px-7 py-3 text-xs font-semibold tracking-widest text-[#80585E] hover:bg-[#F5DED3]"
          >
            ← BACK TO GAMES
          </button>
        </div>
      </section>
    </main>
  )
}

// ------------------------------------
// CATCH THE MOUSE
// ------------------------------------

function CatchTheMouse({ onBack }) {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [isCatching, setIsCatching] = useState(false)
  const [catchEffect, setCatchEffect] = useState(null)
  const [scorePulse, setScorePulse] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem('pawberryMouseBest') || 0)
    } catch {
      return 0
    }
  })

  // Countdown timer
  useEffect(() => {
    if (!isPlaying) return

    if (timeLeft <= 0) {
      setIsPlaying(false)
      return
    }

    const timer = setTimeout(() => {
      setTimeLeft(previous => previous - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [isPlaying, timeLeft])

  // Mouse moves randomly while the game is active
  useEffect(() => {
    if (!isPlaying || isCatching) return

    const mouseTimer = setInterval(() => {
      setMousePosition({
        x: Math.floor(Math.random() * 76) + 12,
        y: Math.floor(Math.random() * 66) + 17,
      })
    }, 1400)

    return () => clearInterval(mouseTimer)
  }, [isPlaying, isCatching])

  const moveMouse = () => {
    setMousePosition({
      x: Math.floor(Math.random() * 76) + 12,
      y: Math.floor(Math.random() * 66) + 17,
    })
  }

  const startGame = () => {
    setScore(0)
    setTimeLeft(30)
    setCatchEffect(null)
    setIsCatching(false)
    setScorePulse(false)
    moveMouse()
    setIsPlaying(true)
  }

  // Catch animation, score update and best-score tracking
  const catchMouse = () => {
    if (!isPlaying || isCatching) return

    const nextScore = score + 1

    setIsCatching(true)
    setScore(nextScore)
    setScorePulse(true)

    // Remember the exact position where the mouse was caught
    setCatchEffect({
      id: Date.now(),
      x: mousePosition.x,
      y: mousePosition.y,
    })

    // Update best score
    if (nextScore > bestScore) {
      setBestScore(nextScore)

      try {
        localStorage.setItem('pawberryMouseBest', String(nextScore))
      } catch {
        // Game still works if browser storage is unavailable
      }
    }

    setTimeout(() => {
      setScorePulse(false)
    }, 350)

    setTimeout(() => {
      setCatchEffect(null)
    }, 700)

    // Let the catch animation finish before moving the mouse
    setTimeout(() => {
      moveMouse()
      setIsCatching(false)
    }, 350)
  }

  return (
    <main className="min-h-screen bg-[#FAF3EF] text-[#263F35]">
      <Navbar />

      <style>{`
        @keyframes mouseCatch {
          0% {
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
            opacity: 1;
          }
          45% {
            transform: translate(-50%, -50%) scale(0.65) rotate(25deg);
            opacity: 0.8;
          }
          100% {
            transform: translate(-50%, -50%) scale(0) rotate(100deg);
            opacity: 0;
          }
        }

        @keyframes floatingScore {
          0% {
            opacity: 0;
            transform: translate(-50%, 0) scale(0.5);
          }
          25% {
            opacity: 1;
            transform: translate(-50%, -15px) scale(1.2);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -65px) scale(1);
          }
        }

        @keyframes scorePop {
          0% { transform: scale(1); }
          45% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }

        .mouse-catch-animation {
          animation: mouseCatch 350ms ease-in forwards;
          pointer-events: none;
        }

        .floating-score-animation {
          animation: floatingScore 700ms ease-out forwards;
        }

        .score-pop-animation {
          animation: scorePop 350ms ease-out;
        }
      `}</style>

      <section className="px-5 pb-8 pt-12 text-center md:pt-16">
        <p className="text-xs tracking-[0.35em] text-[#95666A]">
          PAWBERRY • A QUICK LITTLE CHASE
        </p>

        <h1 className="mt-4 font-serif text-4xl font-semibold italic md:text-6xl">
          Catch the <span className="text-[#E9A18F]">Mouse</span>
        </h1>

        <p className="mt-3 text-sm text-[#8B7770]">
          That cheeky little mouse is on the loose. Catch as many as you can!
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16">
        <div className="mb-5 grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-[#E9D2CE] bg-[#FFF9F5] p-4 text-center">
            <p className="text-[10px] font-semibold tracking-widest text-[#95666A]">SCORE</p>
            <p
              key={score}
              className={`mt-1 text-3xl font-semibold tabular-nums ${
                scorePulse ? 'score-pop-animation' : ''
              }`}
            >
              {score}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E9D2CE] bg-[#FFF9F5] p-4 text-center">
            <p className="text-[10px] font-semibold tracking-widest text-[#95666A]">TIME LEFT</p>
            <p className={`mt-1 text-3xl font-semibold tabular-nums ${timeLeft <= 10 ? 'text-[#C77F7D]' : ''}`}>
              {timeLeft}s
            </p>
          </div>

          <div className="rounded-2xl border border-[#E9D2CE] bg-[#FFF9F5] p-4 text-center">
            <p className="text-[10px] font-semibold tracking-widest text-[#95666A]">BEST SCORE</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">{bestScore}</p>
          </div>
        </div>

        <div
          className="relative h-[420px] overflow-hidden rounded-[28px] border-2 border-[#E9D2CE] bg-[#F5E9DE] shadow-inner sm:h-[500px]"
          style={{
            backgroundImage: 'radial-gradient(#DCC5B6 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          <div className="pointer-events-none absolute left-5 top-5 text-xs font-semibold tracking-widest text-[#A77B69]">
            THE LITTLE MOUSE CHASE
          </div>

          <div className="pointer-events-none absolute bottom-5 right-5 h-12 w-12 opacity-30">
            <Paw className="h-full w-full text-[#A77B69]" />
          </div>

          {/* Mouse */}
          {isPlaying && timeLeft > 0 && (
            <button
              onClick={catchMouse}
              disabled={isCatching}
              aria-label="Catch the mouse"
              className={`absolute z-10 h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-150 hover:scale-125 active:scale-90 sm:h-20 sm:w-20 ${
                isCatching ? 'mouse-catch-animation' : ''
              }`}
              style={{
                left: `${mousePosition.x}%`,
                top: `${mousePosition.y}%`,
              }}
            >
              <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
                <path
                  d="M24 55 Q5 64 13 79 Q19 91 33 80"
                  fill="none"
                  stroke="#B77B70"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <ellipse cx="50" cy="55" rx="30" ry="23" fill="#AAA8A4" />
                <circle cx="29" cy="34" r="15" fill="#AAA8A4" />
                <circle cx="70" cy="34" r="15" fill="#AAA8A4" />
                <circle cx="29" cy="34" r="9" fill="#E8B8B0" />
                <circle cx="70" cy="34" r="9" fill="#E8B8B0" />
                <ellipse cx="50" cy="51" rx="25" ry="21" fill="#C9C4BE" />
                <circle cx="42" cy="48" r="3" fill="#383333" />
                <circle cx="59" cy="48" r="3" fill="#383333" />
                <ellipse cx="50" cy="57" rx="5" ry="4" fill="#C77F7D" />
                <path d="M46 63 Q50 67 54 63" fill="none" stroke="#655454" strokeWidth="2" />
                <path d="M33 57 L17 54 M33 62 L17 65 M67 57 L83 54 M67 62 L83 65" fill="none" stroke="#655454" strokeWidth="1.5" />
              </svg>
            </button>
          )}

          {/* Floating +1 appears where the mouse was caught */}
          {catchEffect && (
            <div
              key={catchEffect.id}
              className="floating-score-animation pointer-events-none absolute z-20 text-2xl font-bold text-[#95666A] drop-shadow-sm"
              style={{
                left: `${catchEffect.x}%`,
                top: `${catchEffect.y}%`,
              }}
            >
              +1
            </div>
          )}

          {/* Start and game-over screen */}
          {!isPlaying && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#FAF3EF]/75 px-5 text-center backdrop-blur-[2px]">
              <div className="mb-5 h-24 w-24">
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <ellipse cx="50" cy="57" rx="30" ry="23" fill="#AAA8A4" />
                  <circle cx="29" cy="35" r="15" fill="#AAA8A4" />
                  <circle cx="70" cy="35" r="15" fill="#AAA8A4" />
                  <circle cx="29" cy="35" r="9" fill="#E8B8B0" />
                  <circle cx="70" cy="35" r="9" fill="#E8B8B0" />
                  <circle cx="42" cy="50" r="3" fill="#383333" />
                  <circle cx="59" cy="50" r="3" fill="#383333" />
                  <ellipse cx="50" cy="59" rx="5" ry="4" fill="#C77F7D" />
                </svg>
              </div>

              <h2 className="font-serif text-3xl font-semibold italic text-[#80585E]">
                {timeLeft === 0 ? 'Time is up!' : 'Ready, kitty?'}
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-6 text-[#8B7770]">
                {timeLeft === 0
                  ? `You caught ${score} mice! Fancy another round?`
                  : 'You have 30 seconds to catch as many mice as possible. Be quick!'}
              </p>

              <button
                onClick={startGame}
                className="mt-7 rounded-full bg-[#263F35] px-9 py-4 text-xs font-semibold tracking-widest text-white transition hover:bg-[#557363]"
              >
                {timeLeft === 0 ? 'PLAY AGAIN' : 'START GAME'}
              </button>
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-xs italic text-[#95666A]">
          Tip: Click the mouse as quickly as you can!
        </p>

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="rounded-full border border-[#E9D2CE] bg-white px-7 py-3 text-xs font-semibold tracking-widest text-[#80585E] transition hover:bg-[#F5DED3]"
          >
            ← BACK TO GAMES
          </button>
        </div>
      </section>
    </main>
  )
}

// ------------------------------------
// FIND THE KITTY
// ------------------------------------

function FindTheKitty({ onBack }) {
  const cats = [
    { name: 'Midnight', color: '#39363D', inner: '#F1E6E8' },
    { name: 'Pumpkin', color: '#E9A42C', inner: '#FFF0D5' },
    { name: 'Cloud', color: '#AAA8BB', inner: '#F2EFF8' },
    { name: 'Cocoa', color: '#A77B69', inner: '#F4E5DC' },
  ]

  const [target, setTarget] = useState(0)
  const [options, setOptions] = useState([])
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState('Find the kitty shown above!')

  const newRound = () => {
    const nextTarget = Math.floor(Math.random() * cats.length)
    const shuffled = [...cats].sort(() => Math.random() - 0.5)
    setTarget(nextTarget)
    setOptions(shuffled)
    setMessage('Find the kitty shown above!')
  }

  useEffect(() => {
    newRound()
  }, [])

  const chooseCat = cat => {
    if (cat.name === cats[target].name) {
      setScore(previous => previous + 1)
      setMessage('Correct! You found the kitty!')
      setTimeout(newRound, 700)
    } else {
      setMessage('Not quite! Try again.')
    }
  }

  return (
    <main className="min-h-screen bg-[#FAF3EF] text-[#263F35]">
      <Navbar />

      <section className="mx-auto max-w-3xl px-5 py-14 text-center">
        <p className="text-xs tracking-[0.3em] text-[#95666A]">PAWBERRY • SHARP EYES</p>
        <h1 className="mt-4 font-serif text-4xl font-semibold italic md:text-6xl">
          Find the <span className="text-[#E9A18F]">Kitty</span>
        </h1>
        <p className="mt-3 text-sm text-[#8B7770]">
          Look at the kitty and find its match below.
        </p>

        <div className="mt-8 rounded-[28px] border border-[#E9D2CE] bg-[#FFF9F5] p-7">
          <p className="text-xs font-semibold tracking-widest text-[#95666A]">FIND THIS CAT</p>
          <div className="mx-auto mt-4 h-36 w-36 rounded-2xl p-3" style={{ backgroundColor: cats[target].inner }}>
            <MemoryCat color={cats[target].color} inner={cats[target].inner} />
          </div>
          <p className="mt-3 font-serif text-2xl text-[#80585E]">{cats[target].name}</p>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4">
          {options.map((cat, index) => (
            <button
              key={`${cat.name}-${index}`}
              onClick={() => chooseCat(cat)}
              className="rounded-2xl border border-[#E9D2CE] bg-[#FFF9F5] p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto h-24 w-24 rounded-xl p-2" style={{ backgroundColor: cat.inner }}>
                <MemoryCat color={cat.color} inner={cat.inner} />
              </div>
              <p className="mt-2 text-sm font-semibold text-[#80585E]">{cat.name}</p>
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm font-semibold text-[#95666A]">{message}</p>
        <p className="mt-2 text-sm text-[#80585E]">Score: {score}</p>

        <button
          onClick={onBack}
          className="mt-8 rounded-full border border-[#E9D2CE] bg-white px-7 py-3 text-xs font-semibold tracking-widest text-[#80585E] hover:bg-[#F5DED3]"
        >
          ← BACK TO GAMES
        </button>
      </section>
    </main>
  )
}

// ------------------------------------
// THE GREAT CAT PUZZLE
// ------------------------------------

const puzzleCats = [
  { id: 1, name: 'Midnight', color: '#303033', shape: ['####', '####'] },
  { id: 2, name: 'Sunny', color: '#F5B536', shape: ['##', '##', '##'] },
  { id: 3, name: 'Cloud', color: '#AAA8BB', shape: ['###', '###'] },
  { id: 4, name: 'Snowball', color: '#E8E2D9', shape: ['##', '##', '##'] },
  { id: 5, name: 'Cocoa', color: '#A77B69', shape: ['###', '###'] },
  { id: 6, name: 'Misty', color: '#8D91A8', shape: ['##', '##', '##'] },
  { id: 7, name: 'Pumpkin', color: '#E9A42C', shape: ['###', '###'] },
  { id: 8, name: 'Oreo', color: '#55515A', shape: ['##', '##', '##'] },
]

function GreatCatPuzzle({ onBack }) {
  const [pieces, setPieces] = useState(() =>
    puzzleCats.map(piece => ({ ...piece, placed: false }))
  )

  const placedCount = pieces.filter(piece => piece.placed).length

  const restart = () => {
    setPieces(puzzleCats.map(piece => ({ ...piece, placed: false })))
  }

  const placeCat = id => {
    setPieces(previous => previous.map(piece =>
      piece.id === id ? { ...piece, placed: true } : piece
    ))
  }

  return (
    <main className="min-h-screen bg-[#FAF3EF] text-[#263F35]">
      <Navbar />

      <section className="px-5 pb-8 pt-12 text-center">
        <p className="text-xs tracking-[0.35em] text-[#95666A]">
          PAWBERRY • A LITTLE PUZZLE
        </p>

        <h1 className="mt-4 font-serif text-4xl font-semibold italic md:text-6xl">
          The Great <span className="text-[#E9A18F]">Cat</span> Puzzle
        </h1>

        <p className="mt-3 text-sm text-[#8B7770]">
          Give every kitty a cosy spot!
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-10">
        <div className="rounded-[28px] border border-[#E9D2CE] bg-[#FFF9F5] p-5 md:p-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#80585E]">
              Cats placed: {placedCount} / {pieces.length}
            </p>

            <button
              onClick={restart}
              className="rounded-full bg-[#263F35] px-5 py-3 text-xs font-semibold tracking-widest text-white"
            >
              RESTART
            </button>
          </div>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#E9D2CE]">
            <div
              className="h-full rounded-full bg-[#557363] transition-all"
              style={{ width: `${(placedCount / pieces.length) * 100}%` }}
            />
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {pieces.map(piece => (
              <button
                key={piece.id}
                disabled={piece.placed}
                onClick={() => placeCat(piece.id)}
                className={`rounded-2xl border border-[#E9D2CE] p-4 transition ${
                  piece.placed
                    ? 'bg-[#E7E9E0] opacity-50'
                    : 'bg-[#F9EDE5] hover:-translate-y-1 hover:shadow-md'
                }`}
              >
                <div className="mx-auto grid w-20 gap-1" style={{ gridTemplateRows: `repeat(${piece.shape.length}, 1fr)` }}>
                  {piece.shape.map((line, row) => (
                    <div key={row} className="flex justify-center gap-1">
                      {[...line].map((cell, col) => (
                        <div
                          key={col}
                          className="h-5 w-5 rounded-sm"
                          style={{ backgroundColor: cell === '#' ? piece.color : 'transparent' }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs font-semibold text-[#80585E]">
                  {piece.placed ? 'Placed!' : piece.name}
                </p>
              </button>
            ))}
          </div>

          {placedCount === pieces.length && (
            <div className="mt-7 rounded-2xl bg-[#263F35] p-6 text-center text-white">
              <h2 className="font-serif text-3xl">Puzzle completed!</h2>
              <p className="mt-2 text-sm text-white/80">
                Every kitty has found a home.
              </p>
              <button
                onClick={restart}
                className="mt-5 rounded-full bg-[#F3DCD5] px-7 py-3 text-xs font-bold tracking-widest text-[#80585E]"
              >
                PLAY AGAIN
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="pb-16 text-center">
        <button
          onClick={onBack}
          className="rounded-full border border-[#E9D2CE] bg-white px-7 py-3 text-xs font-semibold tracking-widest text-[#80585E] hover:bg-[#F5DED3]"
        >
          ← BACK TO GAMES
        </button>
      </div>
    </main>
  )
}

// ------------------------------------
// PLAYGROUND ROUTING
// ------------------------------------

function Playground() {
  const [activeGame, setActiveGame] = useState(null)

  if (activeGame === 'memory') {
    return <KittyMemoryMatch onBack={() => setActiveGame(null)} />
  }

  if (activeGame === 'mouse') {
    return <CatchTheMouse onBack={() => setActiveGame(null)} />
  }

  if (activeGame === 'find') {
    return <FindTheKitty onBack={() => setActiveGame(null)} />
  }

  if (activeGame === 'puzzle') {
    return <GreatCatPuzzle onBack={() => setActiveGame(null)} />
  }

  return <ArcadeHome onSelect={setActiveGame} />
}

export default Playground
