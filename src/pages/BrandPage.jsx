
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { PiPawPrintFill } from 'react-icons/pi'

// Pawberry image collection
const brandImages = {
  hero: '/products/Cat-landscape.png',
  story: '/products/cat-sleeping.png',
  philosophy: '/products/cat-lazy.webp',
  mood: '/products/cat-playing.png',
  packaging: '/products/accessories.png',
  merchandise: '/products/hidecat.webp',
  final: '/products/window.webp',
  food: '/products/food.png',
  toy: '/products/toy.png',
  bed: '/products/bed.png',
  grooming: '/products/grooming.png',
  standing: '/products/cat-standing.webp',
  relax: '/products/relax.png',
  bowl: '/products/bowl.png',
  walking: '/products/walking.png',
  watching: '/products/watching.webp',

}

const palette = [
  { name: 'Berry Cream', hex: '#FAF3EF' },
  { name: 'Soft Blush', hex: '#E9D2CE' },
  { name: 'Peach', hex: '#F0A18F' },
  { name: 'Berry Brown', hex: '#95666A' },
  { name: 'Dusty Mauve', hex: '#A88BAA' },
]

const values = [
  { icon: '♡', title: 'Made with love', text: 'Thoughtful choices for the ones we adore.' },
  { icon: '⌂', title: 'Everyday comfort', text: 'Little comforts for everyday living.' },
  { icon: '✳', title: 'More play, more joy', text: 'Because every day deserves a little fun.' },
  { icon: '♧', title: 'A happy home', text: 'Making room for all the little moments.' },
]

const products = [
  {
    name: 'Whisker Feast',
    price: '₹599',
    category: 'FOOD',
    image: brandImages.food,
  },
  {
    name: 'Playful Paws',
    price: '₹349',
    category: 'TOYS',
    image: brandImages.toy,
  },
  {
    name: 'Cloud Nine Bed',
    price: '₹1,299',
    category: 'COMFORT',
    image: brandImages.bed,
  },
  {
    name: 'Daily Groom Kit',
    price: '₹799',
    category: 'GROOMING',
    image: brandImages.grooming,
  },
]

function BrandPage() {
  return (
    <div className="min-h-screen bg-[#FAF3EF] text-[#69474A] overflow-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[570px] md:min-h-[680px] flex items-center">
        <div className="absolute inset-0">
          <img
            src={brandImages.hero}
            alt="Pawberry lifestyle"
            className="w-full h-full object-cover object-center scale-x-[-1]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8EAE5] via-[#F8EAE5]/90 to-transparent" />
        </div>

        <div className="relative z-10 px-7 md:px-16 py-24 max-w-3xl">
          <p className="text-[9px] md:text-[10px] tracking-[0.45em] mb-7">
            A WORLD MADE FOR LITTLE PAWS
          </p>

          <h1 className="font-serif text-6xl md:text-[110px] leading-none tracking-tight">
            Pawberry
          </h1>

          <p className="text-[10px] md:text-xs tracking-[0.4em] mt-7">
            THE ART OF LIVING WITH CATS
          </p>

          <Link
            to="/shop"
            className="inline-block mt-10 text-[10px] tracking-[0.2em] border-b border-[#69474A] pb-2"
          >
            EXPLORE THE COLLECTION →
          </Link>

          <PiPawPrintFill className="absolute right-40 top-28 text-[#927B78]/30 rotate-12 scale-[4]" />
        </div>
      </section>

      {/* STORY */}
      <section className="grid md:grid-cols-2 items-stretch">
        <div className="h-[340px] md:h-[500px] overflow-hidden">
          <img
            src={brandImages.story}
            alt="A sleepy Pawberry cat"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-[#FAF3EF] px-8 md:px-10 py-10 md:py-12 flex flex-col justify-center relative">
          <PiPawPrintFill className="absolute right-12 top-20 text-[#927B78]/30 rotate-12 scale-[4.5]" />

          <p className="text-[9px] tracking-[0.4em] mb-6">
            THE PAWBERRY STORY
          </p>

          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05]">
            Little things.<br />
            Endless love.
          </h2>

          <p className="text-sm leading-7 text-[#927B78] mt-7 max-w-md">
            We believe life with cats is made of little moments.
            The sleepy mornings, playful afternoons, curious
            adventures and all the cuddles in between.
          </p>

          <p className="text-sm leading-7 text-[#927B78] mt-5 max-w-md">
            Pawberry celebrates those moments with thoughtfully
            chosen essentials made for happier paws.
          </p>

          <Link
            to="/about"
            className="text-[9px] tracking-[0.25em] border-b border-[#69474A] pb-2 mt-7 w-fit"
          >
            OUR STORY →
          </Link>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-[#B9858C] text-[#FFF9F5] relative overflow-hidden">
        <div className="grid md:grid-cols-2 items-center min-h-[300px]">
          <div className="px-8 md:px-16 py-14">
            <p className="text-[9px] tracking-[0.4em] mb-6">
              OUR PHILOSOPHY
            </p>

            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              A softer way<br />
              to love them.
            </h2>
          </div>

          <div className="px-8 md:px-16 py-12 border-l border-white/40 relative">
            <p className="text-md leading-7 text-white/90 max-w-md">
              Thoughtful details, everyday comfort and little
              moments of joy. Everything we do begins with one
              simple thought: they deserve the best.
            </p>

            <PiPawPrintFill className="absolute right-22 bottom-5 text-white/20 rotate-12 scale-[4]" />
          </div>
        </div>
      </section>

      {/* SIGNATURE AND COLOURS */}
      <section className="grid md:grid-cols-2 bg-[#F7EBE7]">
        <div className="px-8 md:px-14 py-16 flex flex-col justify-center text-center border-b md:border-b-0 md:border-r border-[#DCC7C3]">
          <p className="text-[9px] tracking-[0.4em] mb-6">
            THE SIGNATURE
          </p>

          <h2 className="font-serif text-5xl md:text-6xl">
            PAWBERRY
          </h2>

          <p className="text-[9px] tracking-[0.35em] mt-5">
            MADE FOR THE LOVE OF CATS
          </p>

          <span className="text-2xl mt-7">✿</span>
        </div>

        <div className="px-8 md:px-12 py-14">
          <p className="text-[9px] tracking-[0.4em] text-center mb-9">
            OUR COLOUR PALETTE
          </p>

          <div className="grid grid-cols-5 gap-3">
            {palette.map((color) => (
              <div key={color.hex} className="text-center">
                <div
                  className="aspect-square rounded-full border border-[#69474A]/10"
                  style={{ backgroundColor: color.hex }}
                />
                <p className="text-[8px] mt-3 leading-4">{color.name}</p>
                <p className="text-[7px] text-[#A48B85] mt-1">{color.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOODBOARD */}
      <section className="px-3 md:px-10 py-20">
        <div className="text-center mb-10">
          <p className="text-[9px] tracking-[0.4em] mb-4">
            A COLLECTION OF INSPIRATION
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            The Pawberry mood
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          <img
            src={brandImages.mood}
            alt="Playful cat"
            className="w-full aspect-square object-cover"
          />

          <div className="aspect-square bg-[#B9858C] flex items-center justify-center text-white">
            <PiPawPrintFill className="text-8xl" />
          </div>

          <img
            src={brandImages.standing}
            alt="Cat standing"
            className="w-full aspect-square object-cover"
          />

          <div className="aspect-square bg-[#E9D2CE] flex items-center justify-center">
            <span className="text-7xl">♡</span>
          </div>

          <img
            src={brandImages.relax}
            alt="Relaxing cat"
            className="w-full aspect-square object-cover"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-3 mt-3">
          <div className="bg-[#F2E4DE] p-8 md:p-10 flex flex-col justify-center">
            <p className="text-[9px] tracking-[0.3em]">OUR VISUAL LANGUAGE</p>
            <h3 className="font-serif text-3xl mt-5">
              Softness in every detail.
            </h3>
          </div>

          <div className="bg-white p-8 md:p-10 flex flex-col justify-center">
            <p className="text-[9px] tracking-[0.3em]">TYPOGRAPHY</p>
            <span className="font-serif text-8xl mt-3">Aa</span>
            <p className="text-xs tracking-widest mt-3">
              ELEGANT · TIMELESS · WARM
            </p>
          </div>

          <img
            src={brandImages.philosophy}
            alt="A relaxed cat"
            className="w-full h-full min-h-[220px] object-cover"
          />
        </div>
      </section>

      {/* PACKAGING */}
      <section className="grid md:grid-cols-2 bg-[#E9D2CE]">
        <div className="h-[330px] md:h-[480px]">
          <img
            src={brandImages.watching}
            alt="Pawberry accessories"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="px-8 md:px-16 py-16 flex flex-col justify-center">
          <p className="text-[9px] tracking-[0.4em] mb-6">
            THE UNBOXING EXPERIENCE
          </p>

          <h2 className="font-serif text-4xl md:text-5xl leading-tight">
            Thoughtfully<br />wrapped.
          </h2>

          <p className="text-sm text-[#806568] leading-7 mt-6 max-w-sm">
            A little joy, from the very first glance.
            Every detail is designed to make their
            everyday feel a little more special.
          </p>

          <p className="text-[12px] tracking-[0.3em] mt-7">
            OUR PACKAGING →
          </p>
        </div>
      </section>

      {/* MERCHANDISE */}
      <section className="grid md:grid-cols-2">
        <div className="px-8 md:px-16 py-16 flex flex-col justify-center">
          <p className="text-[9px] tracking-[0.4em] mb-6">
            THE LITTLE DETAILS
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            The Pawberry touch.
          </h2>

          <p className="text-sm text-[#927B78] leading-7 mt-6 max-w-sm">
            From little tags to thoughtful treasures,
            every detail carries a little piece of Pawberry.
          </p>

          <Link
            to="/shop"
            className="text-[9px] tracking-[0.25em] border-b border-[#69474A] pb-2 mt-7 w-fit"
          >
            EXPLORE THE COLLECTION →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-1 bg-[#F2E4DE] p-2">
          <div className="aspect-square bg-[#B9858C] flex items-center justify-center text-white">
            <PiPawPrintFill className="text-8xl" />
          </div>

          <img
            src={brandImages.merchandise}
            alt="Pawberry merchandise"
            className="w-full aspect-square object-cover"
          />

          <img
            src={brandImages.walking}
            alt="Pawberry toy"
            className="w-full aspect-square object-cover"
          />

          <div className="aspect-square bg-[#80585E] flex items-center justify-center text-white">
            <span className="font-['Great_Vibes'] text-5xl">
                 Pawberry
            </span>
          </div>
        </div>
      </section>

      {/* BRAND VALUES */}
      <section className="bg-[#FAF3EF] px-6 md:px-12 py-20">
        <div className="text-center mb-14">
          <p className="text-[9px] tracking-[0.4em] mb-5">
            WHAT WE BELIEVE IN
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            Made with meaning.
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {values.map((value) => (
            <div
              key={value.title}
              className="text-center md:border-r last:border-r-0 border-[#DCC7C3] px-3"
            >
              <span className="text-4xl text-[#B9858C]">{value.icon}</span>
              <h3 className="font-serif text-lg mt-5">{value.title}</h3>
              <p className="text-xs text-[#A18781] leading-5 mt-2 max-w-[170px] mx-auto">
                {value.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#F2E4DE] px-5 md:px-12 py-20">
        <div className="text-center mb-12">
          <p className="text-[9px] tracking-[0.4em] mb-5">
            A FEW OF THEIR FAVOURITES
          </p>

          <h2 className="font-serif text-4xl md:text-5xl">
            Everyday treasures.
          </h2>

          <Link
            to="/shop"
            className="inline-block text-[9px] tracking-[0.2em] border-b border-[#69474A] pb-2 mt-6"
          >
            SHOP THE COLLECTION →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {products.map((product) => (
            <Link to="/shop" key={product.name} className="group">
              <div className="overflow-hidden bg-[#FAF3EF]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <p className="text-[8px] tracking-[0.2em] text-[#A18781] mt-4">
                {product.category}
              </p>

              <div className="flex justify-between items-center gap-2 mt-2">
                <h3 className="font-serif text-sm md:text-lg">{product.name}</h3>
                <p className="text-[10px]">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL BANNER */}
      <section className="relative min-h-[430px] md:min-h-[550px] flex items-center">
        <img
          src={brandImages.final}
          alt="Pawberry cat lifestyle"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#80585E]/20 via-[#80585E]/50 to-[#80585E]/90" />

        <div className="relative z-10 ml-auto w-full md:w-1/2 px-8 md:px-10 py-20 text-white">
          <p className="text-[9px] tracking-[0.4em] mb-7">
            FOR THE LOVE OF LITTLE PAWS
          </p>

          <h2 className="font-serif text-5xl md:text-7xl leading-tight">
            Because they<br />
            deserve the best.
          </h2>

          <PiPawPrintFill className="absolute right-20 top-20 text-white/30 rotate-12 scale-[4]" />

          <Link
            to="/shop"
            className="inline-block border border-white px-7 py-4 text-[9px] tracking-[0.25em] mt-9 hover:bg-white hover:text-[#80585E] transition-all duration-300"
          >
            FIND THEIR FAVOURITES →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#80585E] text-[#FAF3EF] px-7 md:px-14 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-14">
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-serif text-4xl">Pawberry</h2>
            <p className="text-[12px] tracking-[0.3em] mt-4">
              A LITTLE LOVE. A LOT OF PURRS.
            </p>
          </div>

          <div>
            <p className="text-[12px] tracking-[0.3em] mb-6">EXPLORE</p>
            <div className="flex flex-col gap-3 text-md text-white/75">
              <Link to="/">Home</Link>
              <Link to="/shop">Shop</Link>
              <Link to="/playground">Playground</Link>
              <Link to="/about">About</Link>
              <Link to="/brand">Brand</Link>
            </div>
          </div>

          <div>
            <p className="text-[12px] tracking-[0.3em] mb-6">OUR PROMISE</p>
            <p className="text-sm leading-6 text-white/75 max-w-md">
              Thoughtfully chosen essentials for happier paws,
              softer moments and a home full of love.
            </p>
          </div>

          <div>
            <p className="text-[12px] tracking-[0.3em] mb-6">FOLLOW ALONG</p>
            <div className="flex gap-5 text-3xl">
              <span>◎</span>
              <span>♡</span>
              <span>▶</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-7 flex flex-col md:flex-row justify-between gap-4 text-[12px] tracking-[0.2em] text-white/70">
          <p>© 2026 PAWBERRY. MADE WITH LOVE.</p>
          <p>FOR THE LOVE OF CATS.</p>
        </div>
      </footer>
    </div>
  )
}

export default BrandPage
