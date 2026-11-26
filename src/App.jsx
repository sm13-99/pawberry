import { Link } from 'react-router-dom'
import Navbar from './components/Navbar'


function App() {
  return (
    <div className="h-screen w-full overflow-hidden bg-[#FAF9F7] text-[#171717]">

{/* COMMON NAVBAR */}
<Navbar />

      {/* HERO */}
      <main className="relative h-[calc(100vh-100px)] w-full">

        {/* CAT IMAGE */}
        <div className="absolute bottom-0 right-0 z-0 flex h-full w-full items-end justify-end md:w-[68%]">
          <img
            src="/pawberry-hero-art.png"
            alt="Two adventurous Pawberry cats"
            className="h-full w-auto max-w-none object-contain object-bottom"
          />
        </div>

        {/* LEFT CONTENT */}
        <section className="absolute left-0 top-0 z-10 w-full px-8 pt-12 md:w-[65%] md:px-14 md:pt-12">

          <p className="mb-8 text-[14px] font-semibold tracking-[0.3em]">
            CHARACTER / STORIES / WORLDS
          </p>

          <h1 className="text-[clamp(68px,8vw,124px)] font-black leading-[1.04] tracking-[-0.075em]">
            tiny
            <br />
            creatures,
            <br />
            big stories<span className="text-[#F3A0A5]">.</span>
          </h1>

          <p className="mt-8 font-serif text-[20px] leading-[1.45] italic text-[#555] md:text-[22px]">
            Everything your little companion loves.
            <br />
            Made with care, chosen with love.
          </p>

          {/* BUTTONS */}
          <div className="mt-9 flex items-center gap-7">

            <Link
              to="/shop"
              className="flex items-center gap-7 rounded-full bg-black px-9 py-5 text-[14px] tracking-[0.17em] text-white transition hover:bg-[#263F35]"
            >
              EXPLORE PAWBERRY
              <span className="text-xl">→</span>
            </Link>

            <button className="flex items-center gap-4 text-[14px] font-semibold tracking-[0.13em]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-black">
                ▶
              </span>
              WATCH STORY
            </button>

          </div>
        </section>

        {/* BOTTOM LEFT DETAILS */}
        <div className="absolute bottom-8 left-8 z-20 flex items-center gap-5 md:left-14">

          <div className="text-[12px] leading-[2] text-gray-500">
            <p>01</p>
            <p>02</p>
            <p>03</p>
          </div>

          <div className="h-[90px] w-[90px] overflow-hidden rounded-lg border border-gray-200 bg-white">
            <img
              src="/pawberry-hero-art.png"
              alt="Pawberry characters"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-[12px] leading-[1.8] tracking-[0.16em] text-gray-500">
            SMALL
            <br />
            WORLDS
            <br />
            BRIGHTER
            <br />
            PERSONALITIES
          </p>
        </div>

        {/* SCROLL */}
        <div className="absolute bottom-10 right-14 z-20 text-center">
          <p className="text-[14px] font-bold tracking-[0.25em]">
            SCROLL
          </p>
          <p className="mt-4 text-4xl font-light">↓</p>
        </div>

      </main>
    </div>
  )
}

export default App
