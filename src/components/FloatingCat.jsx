
import { useEffect, useRef, useState } from 'react'
import './FloatingCat.css'

function FloatingCat() {
  const [position, setPosition] = useState({
    x: 40,
    y: 220,
  })

  const [mood, setMood] = useState('idle')
  const [dragging, setDragging] = useState(false)

  const dragOffset = useRef({ x: 0, y: 0 })
  const catRef = useRef(null)

  useEffect(() => {
    const moveCat = () => {
      if (dragging) return

      const width = window.innerWidth
      const height = window.innerHeight

      const behaviors = ['wander', 'peek', 'climb', 'idle']
      const nextMood =
        behaviors[Math.floor(Math.random() * behaviors.length)]

      setMood(nextMood)

      let x
      let y

      if (nextMood === 'peek') {
        const side = Math.random() > 0.5 ? 'left' : 'right'
        x = side === 'left' ? -55 : width - 65
        y = Math.random() * (height - 180) + 80
      } else if (nextMood === 'climb') {
        x = Math.random() > 0.5 ? 5 : width - 115
        y = Math.random() * (height - 220) + 100
      } else {
        x = Math.random() * Math.max(0, width - 130)
        y = Math.random() * Math.max(0, height - 180)
      }

      setPosition({ x, y })
    }

    const interval = setInterval(moveCat, 7000)

    return () => clearInterval(interval)
  }, [dragging])

  const handlePointerDown = (event) => {
    event.preventDefault()

    const rect = catRef.current.getBoundingClientRect()

    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }

    event.currentTarget.setPointerCapture(event.pointerId)
    setDragging(true)
    setMood('caught')
  }

  const handlePointerMove = (event) => {
    if (!dragging) return

    setPosition({
      x: Math.max(
        0,
        Math.min(
          window.innerWidth - 100,
          event.clientX - dragOffset.current.x
        )
      ),
      y: Math.max(
        0,
        Math.min(
          window.innerHeight - 110,
          event.clientY - dragOffset.current.y
        )
      ),
    })
  }

  const handlePointerUp = () => {
    setDragging(false)
    setMood('idle')
  }

  return (
    <div
      ref={catRef}
      className={`floating-cat ${mood} ${dragging ? 'dragging' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="button"
      tabIndex={0}
      aria-label="Catch and drag the Pawberry cat"
    >
      <svg
        viewBox="0 0 150 150"
        className="cat-illustration"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Tail */}
        <path
          className="cat-tail"
          d="M104 105 C142 110 144 65 121 63 C108 62 110 81 124 79"
          fill="none"
          stroke="#C98D68"
          strokeWidth="15"
          strokeLinecap="round"
        />

        {/* Tail tip */}
        <path
          d="M124 79 Q137 78 137 68"
          fill="none"
          stroke="#E9B99B"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Back legs */}
        <ellipse cx="96" cy="119" rx="17" ry="12" fill="#DDA27D" />
        <ellipse cx="53" cy="120" rx="16" ry="12" fill="#E7B999" />

        {/* Body */}
        <ellipse cx="76" cy="101" rx="39" ry="34" fill="#E7B999" />

        {/* Belly */}
        <ellipse cx="76" cy="108" rx="25" ry="25" fill="#F7E8D8" />

        {/* Front paws */}
        <ellipse cx="51" cy="128" rx="13" ry="8" fill="#F7E8D8" />
        <ellipse cx="94" cy="128" rx="13" ry="8" fill="#F7E8D8" />

        {/* Ears */}
        <path
          d="M37 56 L32 17 Q34 7 45 19 L64 40 Z"
          fill="#DDA27D"
        />
        <path
          d="M89 39 L111 15 Q121 8 121 23 L112 62 Z"
          fill="#DDA27D"
        />

        {/* Inner ears */}
        <path
          d="M39 38 L37 24 L49 39 Z"
          fill="#C77F7D"
        />
        <path
          d="M100 39 L114 23 L110 47 Z"
          fill="#C77F7D"
        />

        {/* Head */}
        <ellipse cx="76" cy="65" rx="46" ry="42" fill="#E8B999" />

        {/* Face patch */}
        <ellipse cx="77" cy="78" rx="32" ry="26" fill="#F8EBDD" />

        {/* Eyes */}
        <ellipse cx="59" cy="63" rx="10" ry="13" fill="#53654C" />
        <ellipse cx="94" cy="63" rx="10" ry="13" fill="#53654C" />

        <ellipse cx="60" cy="63" rx="5" ry="8" fill="#252D24" />
        <ellipse cx="95" cy="63" rx="5" ry="8" fill="#252D24" />

        <circle cx="63" cy="58" r="3" fill="white" />
        <circle cx="98" cy="58" r="3" fill="white" />

        {/* Nose */}
        <path
          d="M72 78 Q76 73 80 78 Q76 84 72 78"
          fill="#B97879"
        />

        {/* Mouth */}
        <path
          d="M76 83 Q72 89 67 85 M76 83 Q80 89 85 85"
          fill="none"
          stroke="#795D5D"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Whiskers */}
        <path
          d="M44 82 L18 77 M44 88 L19 91 M108 82 L132 77 M108 88 L133 92"
          stroke="#A77C69"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Collar */}
        <path
          d="M48 99 Q76 112 104 98"
          fill="none"
          stroke="#526B50"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Collar charm */}
        <circle cx="76" cy="107" r="6" fill="#D9A17D" />
        <circle cx="76" cy="107" r="3" fill="#F8EBDD" />

        {/* Blush */}
        <ellipse cx="46" cy="80" rx="7" ry="4" fill="#D98F8A" opacity=".4" />
        <ellipse cx="106" cy="80" rx="7" ry="4" fill="#D98F8A" opacity=".4" />
      </svg>
    </div>
  )
}

export default FloatingCat
