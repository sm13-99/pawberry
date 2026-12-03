
import { Link } from 'react-router-dom'
import {
  PiPawPrintFill,
  PiHeartFill,
  PiInstagramLogoFill,
  PiFacebookLogoFill,
  PiYoutubeLogoFill,
  PiPinterestLogoFill,
  PiEnvelopeSimpleFill,
  PiPaperPlaneRightFill,
} from 'react-icons/pi'

function Footer() {
  const socialLinks = [
    { name: 'Instagram', Icon: PiInstagramLogoFill },
    { name: 'Facebook', Icon: PiFacebookLogoFill },
    { name: 'YouTube', Icon: PiYoutubeLogoFill },
    { name: 'Pinterest', Icon: PiPinterestLogoFill },
  ]

  return (
    <footer className="relative isolate overflow-hidden bg-[#FAEEE6] text-[#80585E]">

      {/* Footer illustration */}
      <img
        src="/products/footer.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 -z-10 h-auto w-full"
      />

      {/* Main footer content */}
      <div className="relative z-10 mx-auto grid max-w-[1700px] grid-cols-1 gap-10 px-7 pb-[39vw] pt-16 sm:grid-cols-2 sm:gap-12 sm:px-12 sm:pb-[31vw] sm:pt-20 lg:grid-cols-[1.4fr_0.85fr_1.1fr_1fr] lg:gap-0 lg:px-16 lg:pb-[17vw] lg:pt-32 xl:px-20">

        {/* BRAND */}
        <div className="lg:pr-12">
          <div className="flex items-center gap-3">
            <PiPawPrintFill className="text-5xl text-[#95666A]" />
            <PiHeartFill className="text-2xl text-[#F0A18F]" />
          </div>

          <h2 className="mt-2 font-serif text-6xl font-semibold tracking-tight">
            Pawberry
          </h2>

          <p className="mt-4 text-sm font-semibold tracking-[0.22em]">
            A LITTLE LOVE. A LOT OF PURRS.
          </p>

          <p className="mt-7 max-w-sm text-base leading-8 text-[#80585E]/85">
            Thoughtfully chosen essentials for happier paws,
            softer moments and a home full of love.
          </p>

          {/* Newsletter */}
          <div className="mt-8 flex max-w-md items-center gap-3 rounded-full border border-[#D9B5B3] bg-[#FAF3EF]/95 p-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
              <PiEnvelopeSimpleFill className="text-2xl" />
            </div>

            <span className="flex-1 text-sm sm:text-base">
              Join our cat-loving community!
            </span>

            <button
              type="button"
              aria-label="Subscribe to newsletter"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#80585E] text-white transition duration-300 hover:bg-[#95666A] hover:scale-105"
            >
              <PiPaperPlaneRightFill className="text-2xl" />
            </button>
          </div>
        </div>

        {/* EXPLORE */}
        <div className="border-t border-[#D9B5B3] pt-8 sm:border-t-0 sm:pt-0 lg:border-l lg:pl-9 lg:pt-0 xl:pl-12">
          <h3 className="mb-8 flex items-center gap-3 font-serif text-2xl font-semibold">
            <PiPawPrintFill className="text-4xl text-[#95666A]" />
            Explore
          </h3>

          <div className="flex flex-col gap-5 text-base">
            <Link to="/" className="transition hover:translate-x-1 hover:text-[#A88BAA]">
              Home
            </Link>
            <Link to="/shop" className="transition hover:translate-x-1 hover:text-[#A88BAA]">
              Shop
            </Link>
            <Link to="/playground" className="transition hover:translate-x-1 hover:text-[#A88BAA]">
              Playground
            </Link>
            <Link to="/about" className="transition hover:translate-x-1 hover:text-[#A88BAA]">
              About
            </Link>
            <Link to="/brand" className="transition hover:translate-x-1 hover:text-[#A88BAA]">
              Brand
            </Link>
          </div>
        </div>

        {/* OUR PROMISE */}
        <div className="border-t border-[#D9B5B3] pt-8 sm:border-t-0 sm:pt-0 lg:border-l lg:pl-9 lg:pt-0 xl:pl-12">
          <h3 className="mb-8 flex items-center gap-3 font-serif text-2xl font-semibold">
            <PiPawPrintFill className="text-4xl text-[#95666A]" />
            Our Promise
          </h3>

          <div className="flex flex-col gap-5 text-base text-[#80585E]/90">
            <p>Quality & Care</p>
            <p>Happy Pets</p>
            <p>Thoughtful Choices</p>
            <p>FAQs</p>
            <p>Contact Us</p>
          </div>
        </div>

        {/* FOLLOW ALONG */}
        <div className="border-t border-[#D9B5B3] pt-8 sm:border-t-0 sm:pt-0 lg:border-l lg:pl-9 lg:pt-0 xl:pl-12">
          <h3 className="mb-8 flex items-center gap-3 font-serif text-2xl font-semibold">
            <PiPawPrintFill className="text-4xl text-[#95666A]" />
            Follow Along
          </h3>

          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ name, Icon }) => (
              <a
                key={name}
                href="#"
                aria-label={name}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E9D2CE]/90 text-2xl transition duration-300 hover:-translate-y-1 hover:bg-[#80585E] hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>

          <p className="mt-10 font-serif text-3xl italic leading-tight">
            Let's stay
            <br />
            connected!
          </p>

          <PiHeartFill className="mt-4 text-3xl text-[#95666A]" />
        </div>
      </div>

      {/* Copyright and payment information */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-5 pb-6 pt-5 text-[#FAF3EF] sm:px-8 sm:pb-8">
        <div className="mx-auto flex max-w-[1700px] flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">

          <div className="flex flex-wrap items-center justify-center gap-3 text-sm tracking-wide sm:text-base">
            <PiPawPrintFill className="text-3xl text-[#E9D2CE]" />
            <span>© 2026 Pawberry. Made with love.</span>
            <span className="hidden text-white/50 md:inline">|</span>
            <span>For the love of cats.</span>
          </div>

          {/* Payment methods 
          <div className="flex flex-wrap items-center justify-center gap-2">
            {['VISA', 'Mastercard', 'UPI', 'RuPay'].map((payment) => (
              <span
                key={payment}
                className="rounded-md bg-white px-4 py-3 text-xs font-bold text-[#263F35] sm:text-sm"
              >
                {payment}
              </span>
            ))}
          </div> */}
        </div>
      </div>

    </footer>
  )
}

export default Footer
