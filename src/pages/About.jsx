
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { PiPawPrintFill } from 'react-icons/pi'

function About() {
  const values = [
    {
      icon: '♡',
      title: 'Made with Love',
      desc: 'Thoughtful essentials for the little companions who mean everything.'
    },
    {
      icon: '✳',
      title: 'Everyday Comfort',
      desc: 'Cozy favourites and useful finds for happier everyday moments.'
    },
    {
      icon: '✿',
      title: 'More Play, More Joy',
      desc: 'Fun little discoveries that make every day more exciting.'
    },
    {
      icon: '♡',
      title: 'Happy Little Moments',
      desc: 'Celebrating all the little moments that make life with cats special.'
    }
  ]

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FAF3EF] text-[#593F40]">
      <Navbar />

      {/* Hero */}
      <section className="px-4 sm:px-6 md:px-10 lg:px-12 pt-6 sm:pt-8 md:pt-12">
        <div className="max-w-[1920px] mx-auto">
          <div className="relative min-h-[520px] sm:min-h-[560px] md:min-h-[620px] lg:min-h-[680px] rounded-[22px] md:rounded-[28px] overflow-hidden flex items-center bg-[#E9D2CE]">

            <img
              src="/products/Cat-landscape.png"
              alt="Pawberry cat lifestyle"
              className="absolute inset-0 w-full h-full object-cover object-center scale-x-[-1]"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF3EF]/95 via-[#FAF3EF]/80 to-[#FAF3EF]/10" />

            <div className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-16 py-16 sm:py-20 max-w-2xl">

              <p className="text-[10px] sm:text-xs tracking-[3px] sm:tracking-[5px] text-[#95666A] mb-5 sm:mb-7">
                THE STORY BEHIND PAWBERRY
              </p>

              <p className="font-['Great_Vibes'] text-5xl sm:text-6xl md:text-7xl text-[#95666A] mb-2">
                A little love,
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-5 sm:mb-7 text-[#593F40]">
                a lot of purrs.
              </h1>

              <p className="text-[#795D5D] leading-7 sm:leading-8 text-sm sm:text-base md:text-lg max-w-md mb-7 sm:mb-9">
                Because every little paw deserves a life full of comfort,
                happiness and endless love.
              </p>

              <Link
                to="/shop"
                className="inline-block bg-[#95666A] text-white px-7 sm:px-9 py-3.5 sm:py-4 rounded-full text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] hover:bg-[#79545A] transition-all duration-300"
              >
                DISCOVER PAWBERRY
              </Link>
            </div>

            <PiPawPrintFill className="absolute right-4 bottom-4 sm:right-8 sm:bottom-8 text-white/50 text-5xl sm:text-7xl rotate-12 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-20 md:py-28 lg:py-32">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-14 md:gap-12 lg:gap-24 items-center">

          <div className="relative">
            <p className="text-[10px] sm:text-xs tracking-[4px] sm:tracking-[5px] text-[#A88BAA] mb-5 sm:mb-6">
              OUR STORY
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-5xl lg:text-6xl leading-tight mb-6 sm:mb-8 text-[#593F40]">
              A world made
              <br />
              for little paws.
            </h2>

            <p className="text-sm sm:text-base text-[#795D5D] leading-7 sm:leading-8 mb-5">
              At Pawberry, we believe that pets are more than just pets.
              They're family, best friends and little bundles of happiness
              that make every day special.
            </p>

            <p className="text-sm sm:text-base text-[#795D5D] leading-7 sm:leading-8 mb-8 sm:mb-9">
              That's why we bring together everyday essentials, playful
              favourites and cozy comforts to make life a little sweeter
              for your furry companions.
            </p>

            <p className="font-['Great_Vibes'] text-4xl sm:text-5xl text-[#95666A]">
              With love, Pawberry
            </p>

            <PiPawPrintFill className="absolute right-0 sm:right-2 bottom-0 text-[#E9D2CE] text-4xl sm:text-5xl rotate-12 pointer-events-none" />
          </div>

          <div className="relative w-full">
            <div className="rounded-t-[38%] sm:rounded-t-[45%] md:rounded-t-[48%] rounded-b-[22px] sm:rounded-b-[28px] overflow-hidden bg-[#E9D2CE]">
              <img
                src="/products/cat-sleeping.png"
                alt="A peacefully sleeping cat"
                className="w-full h-[450px] sm:h-[450px] md:h-[480px] lg:h-[800px] object-cover object-center"
              />
            </div>

            <div className="absolute -bottom-5 sm:-bottom-6 left-2 sm:-left-5 bg-[#F0A18F] text-white rounded-full w-20 h-20 sm:w-28 sm:h-28 flex items-center justify-center text-center rotate-[-12deg] shadow-lg">
              <span className="font-serif text-sm sm:text-lg leading-tight">
                Made
                <br />
                with love
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-[#E9D2CE] px-5 sm:px-8 py-16 sm:py-20 md:py-28 text-center relative overflow-hidden">

        <PiPawPrintFill className="absolute top-4 left-3 sm:top-8 sm:left-8 text-white/40 text-4xl sm:text-7xl -rotate-12 pointer-events-none" />

        <PiPawPrintFill className="absolute bottom-4 right-3 sm:bottom-8 sm:right-8 text-white/40 text-4xl sm:text-7xl rotate-12 pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10">

          <p className="text-[10px] sm:text-xs tracking-[4px] sm:tracking-[5px] text-[#95666A] mb-5 sm:mb-6">
            OUR PHILOSOPHY
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight text-[#593F40] mb-6 sm:mb-8">
            It's the little things
            <br />
            that make life <span className="italic">lovely.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#795D5D] leading-7 sm:leading-8 max-w-2xl mx-auto">
            A favourite cozy spot. A new toy. A happy little purr.
            We celebrate the everyday moments that make life with
            our furry friends so special.
          </p>

          <p className="font-['Great_Vibes'] text-4xl sm:text-5xl text-[#95666A] mt-7 sm:mt-8">
            For the love of little paws
          </p>
        </div>
      </section>

      {/* Brand Values */}
      <section className="px-5 sm:px-8 md:px-12 py-16 sm:py-20 md:py-28 lg:py-32">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-10 sm:mb-14 md:mb-16">

            <p className="text-[10px] sm:text-xs tracking-[4px] sm:tracking-[5px] text-[#A88BAA] mb-5">
              THE PAWBERRY WAY
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#593F40]">
              Little things. Big love.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">

            {values.map((item, index) => (
              <div
                key={item.title}
                className={`rounded-[20px] sm:rounded-[24px] p-7 sm:p-8 md:p-9 text-center transition-all duration-500 hover:-translate-y-2 ${
                  index % 2 === 0 ? 'bg-[#F0E4DF]' : 'bg-[#E9D2CE]'
                }`}
              >
                <div className="font-serif text-4xl sm:text-5xl text-[#A56F75] mb-5 sm:mb-7">
                  {item.icon}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#593F40] mb-3 sm:mb-4">
                  {item.title}
                </h3>

                <p className="text-sm text-[#795D5D] leading-7">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Meet the Family */}
      <section className="px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-24">
        <div className="w-full max-w-[1920px] mx-auto bg-[#F0E4DF] rounded-[22px] sm:rounded-[28px] overflow-hidden">

          <div className="grid grid-cols-1 md:grid-cols-2 items-center">

            <div className="w-full h-full sm:h-[450px] md:h-[500px] lg:h-full overflow-hidden">
              <img
                src="/products/cat-standing.webp"
                alt="Meet the Pawberry family"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="px-6 sm:px-9 md:px-10 lg:px-16 py-10 sm:py-14 md:py-12 lg:py-20">

              <p className="text-[10px] sm:text-xs tracking-[4px] sm:tracking-[5px] text-[#A88BAA] mb-5 sm:mb-6">
                MEET THE PAWBERRY FAMILY
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl md:text-4xl lg:text-6xl leading-tight text-[#593F40] mb-6 sm:mb-8">
                Small paws,
                <br />
                <span className="italic">big personalities.</span>
              </h2>

              <p className="text-sm sm:text-base text-[#795D5D] leading-7 sm:leading-8 mb-5 sm:mb-6">
                From curious explorers to professional nap-takers,
                every cat has a personality worth celebrating.
              </p>

              <p className="text-sm sm:text-base text-[#795D5D] leading-7 sm:leading-8 mb-7 sm:mb-9">
                Pawberry is here to make their everyday adventures,
                cozy moments and playful little discoveries even more special.
                Because a happy cat makes a happy home.
              </p>

              <Link
                to="/shop"
                className="inline-flex items-center gap-3 text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] text-[#95666A] border-b border-[#95666A] pb-3 hover:text-[#593F40] hover:border-[#593F40] transition-all duration-300"
              >
                FIND THEIR FAVOURITES <span>→</span>
              </Link>

            </div>
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="px-5 sm:px-8 py-16 sm:py-20 md:py-28 lg:py-32 text-center relative overflow-hidden">

        <PiPawPrintFill className="absolute left-[3%] sm:left-[10%] top-8 sm:top-12 text-[#E9D2CE] text-4xl sm:text-6xl -rotate-12 pointer-events-none" />

        <PiPawPrintFill className="absolute right-[3%] sm:right-[10%] bottom-8 sm:bottom-12 text-[#E9D2CE] text-4xl sm:text-6xl rotate-12 pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10">

          <p className="text-[10px] sm:text-xs tracking-[4px] sm:tracking-[5px] text-[#A88BAA] mb-5 sm:mb-6">
            A LITTLE MORE LOVE
          </p>

          <p className="font-['Great_Vibes'] text-4xl sm:text-5xl md:text-6xl text-[#95666A] mb-2">
            Because they deserve
          </p>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#593F40] mb-6 sm:mb-7">
            the very best.
          </h2>

          <p className="text-sm sm:text-base text-[#795D5D] leading-7 sm:leading-8 mb-8 sm:mb-10">
            Discover little things that make their world a happier place.
          </p>

          <Link
            to="/shop"
            className="inline-block bg-[#95666A] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-[10px] sm:text-xs tracking-[2px] sm:tracking-[3px] hover:bg-[#79545A] hover:-translate-y-1 transition-all duration-300"
          >
            EXPLORE THE SHOP
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#593F40] text-[#FAF3EF] px-5 sm:px-6 py-10 sm:py-12 text-center">

        <p className="font-['Great_Vibes'] text-5xl sm:text-6xl mb-3">
          Pawberry
        </p>

        <p className="text-[9px] sm:text-xs tracking-[2px] sm:tracking-[3px] text-[#E9D2CE]">
          MADE WITH LOVE FOR LITTLE PAWS
        </p>

      </footer>

    </div>
  )
}

export default About
