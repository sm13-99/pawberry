
import { useState } from 'react'
import Navbar from '../components/Navbar'

function Playground() {
  const [zoomies, setZoomies] = useState(false)

  return (
    <div className="min-h-screen bg-[#FAF9F7] overflow-hidden">
      <Navbar />

      <style>{`
        @keyframes catWalk {
          0% { transform: translate(0, 0) rotate(0deg); }
          20% { transform: translate(18vw, -25px) rotate(-8deg); }
          40% { transform: translate(38vw, 25px) rotate(8deg); }
          60% { transform: translate(55vw, -35px) rotate(-5deg); }
          80% { transform: translate(35vw, 15px) rotate(8deg); }
          100% { transform: translate(60vw, -10px) rotate(0deg); }
        }

        @keyframes catJump {
          0%, 100% { margin-top: 0; }
          50% { margin-top: -35px; }
        }

        @keyframes yarnRoll {
          0%, 100% { transform: rotate(0deg) translateY(0); }
          50% { transform: rotate(180deg) translateY(-18px); }
        }

        @keyframes floatPaw {
          0%, 100% { transform: translateY(0) rotate(-10deg); opacity: .3; }
          50% { transform: translateY(-25px) rotate(15deg); opacity: .8; }
        }

        .cat-walk {
          animation: catWalk 14s ease-in-out infinite alternate,
                     catJump 1.2s ease-in-out infinite;
        }

        .cat-zoomies {
          animation: catWalk 5s ease-in-out infinite alternate,
                     catJump .5s ease-in-out infinite;
        }

        .yarn-ball {
          animation: yarnRoll 2s ease-in-out infinite;
        }

        .floating-paw {
          animation: floatPaw 3s ease-in-out infinite;
        }
      `}</style>

      {/* HERO */}
      <section className="px-6 md:px-14 pt-16 md:pt-24 text-center">
        <p className="text-xs tracking-[0.35em] text-[#A58B79] mb-5">
          A LITTLE SPACE FOR A LOT OF FUN
        </p>

        <h1 className="text-4xl md:text-7xl font-semibold tracking-tight text-[#263F35]">
          LET THE GOOD
          <br />
          TIMES <span className="italic text-[#E9A6A5]">PAW!</span>
        </h1>

        <p className="mt-6 text-sm md:text-base text-gray-500 max-w-lg mx-auto leading-7">
          No rules, no worries. Just happy paws, playful moments
          and a whole lot of cat energy.
        </p>

        <button
          onClick={() => setZoomies(!zoomies)}
          className="mt-8 rounded-full bg-[#263F35] px-8 py-4 text-xs tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#557363] hover:scale-105"
        >
          {zoomies ? 'SLOW DOWN, KITTY!' : 'MAKE THE CAT PLAY!'}
        </button>
      </section>

      {/* PLAYGROUND STAGE */}
      <section className="relative mx-4 md:mx-14 mt-14 md:mt-20 h-[360px] md:h-[430px] overflow-hidden rounded-[30px] bg-[#EDE8DF]">

        {/* DECORATIVE TEXT */}
        <p className="absolute left-6 top-6 text-[10px] tracking-[0.25em] text-[#9C8C7D]">
          PAW BERRY PLAYGROUND
        </p>

        <p className="absolute right-6 top-6 text-[10px] tracking-[0.2em] text-[#9C8C7D]">
          EST. 2026
        </p>

        {/* FLOATING PAW PRINTS */}
        <span className="floating-paw absolute left-[15%] top-[30%] text-3xl opacity-40">
          🐾
        </span>

        <span className="floating-paw absolute left-[70%] top-[20%] text-2xl opacity-40" style={{ animationDelay: '1s' }}>
          🐾
        </span>

        <span className="floating-paw absolute left-[45%] top-[70%] text-3xl opacity-40" style={{ animationDelay: '2s' }}>
          🐾
        </span>

        {/* PLAYFUL CAT */}
        <div
          className={`absolute left-0 top-[42%] z-10 text-6xl md:text-8xl cursor-pointer select-none ${
            zoomies ? 'cat-zoomies' : 'cat-walk'
          }`}
          title="Look at me go!"
        >
          🐈
        </div>

        {/* YARN BALL */}
        <div className="yarn-ball absolute bottom-[18%] left-[25%] text-5xl md:text-6xl">
          🧶
        </div>

        {/* SMALL TOY */}
        <div className="absolute bottom-[17%] right-[15%] text-4xl">
          🧸
        </div>

        {/* FLOOR */}
        <div className="absolute bottom-0 left-0 right-0 h-3 bg-[#D8CFC1]" />

        <p className="absolute bottom-7 left-0 right-0 text-center text-[10px] tracking-[0.25em] text-[#8F8275]">
          GOOD THINGS HAPPEN WHEN WE PLAY
        </p>
      </section>

      {/* BOTTOM MESSAGE */}
      <section className="px-6 py-16 text-center">
        <p className="text-2xl md:text-3xl font-medium text-[#263F35]">
          More play. More purrs. More happiness.
        </p>
        <p className="mt-3 text-sm text-gray-500">
          Because every cat deserves a little adventure.
        </p>
      </section>
    </div>
  )
}

export default Playground
