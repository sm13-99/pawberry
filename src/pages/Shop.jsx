
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PiPawPrintFill } from 'react-icons/pi'
import Navbar from '../components/Navbar'
import { useCart } from '../context/CartContext'

const MAX_PRODUCT_QUANTITY = 15

export const products = [
  {
    id: 1,
    name: 'Whisker Feast',
    category: 'Food',
    price: 599,
    image: '/products/food.png',
    description: 'Nutritious everyday cat food',
    tag: 'BESTSELLER',
    color: '#F5E8D9',
  },
  {
    id: 2,
    name: 'Cloud Nine Bed',
    category: 'Furniture',
    price: 1299,
    image: '/products/bed.png',
    description: 'A cosy bed for peaceful naps',
    tag: 'POPULAR',
    color: '#E8E8DF',
  },
  {
    id: 3,
    name: 'Playful Paws',
    category: 'Toys',
    price: 349,
    image: '/products/toy.png',
    description: 'A playful toy for curious cats',
    tag: 'NEW',
    color: '#F4E1DD',
  },
  {
    id: 4,
    name: 'Daily Groom Kit',
    category: 'Grooming',
    price: 799,
    image: '/products/grooming.png',
    description: 'Gentle grooming essentials',
    tag: '',
    color: '#E4EAE2',
  },
  {
    id: 5,
    name: 'Little Explorer',
    category: 'Accessories',
    price: 499,
    image: '/products/accessories.png',
    description: 'Cute everyday cat accessories',
    tag: '',
    color: '#F2E6D7',
  },
  {
    id: 6,
    name: 'Purrfect Bowl',
    category: 'Feeding',
    price: 399,
    image: '/products/bowl.png',
    description: 'A stylish feeding bowl',
    tag: '',
    color: '#E5E8EC',
  },
]

const categories = [
  'All',
  'Food',
  'Toys',
  'Furniture',
  'Grooming',
  'Accessories',
  'Feeding',
]

// Decorative doodles used only on coloured backgrounds
function DoodlePattern({ variant = 'green' }) {
  const isGreen = variant === 'green'

  const mainColor = isGreen ? 'text-[#FAF3EF]' : 'text-[#263F35]'
  const secondColor = isGreen ? 'text-[#E9D2CE]' : 'text-[#95666A]'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Paw prints */}
      <PiPawPrintFill className={`absolute left-[8%] top-[14%] h-8 w-8 rotate-[-25deg] ${mainColor} opacity-[0.18]`} />

      <PiPawPrintFill className={`absolute right-[0%] top-[20%] h-12 w-12 rotate-[20deg] ${secondColor} opacity-[0.18]`} />

      <PiPawPrintFill className={`absolute bottom-[5%] left-[38%] h-7 w-7 rotate-[15deg] ${secondColor} opacity-[0.20]`} />

      {/* Stars */}
      <span className={`absolute left-[28%] top-[12%] text-3xl ${secondColor} opacity-40`}>
        ✳
      </span>

      <span className={`absolute right-[30%] top-[65%] text-2xl ${mainColor} opacity-30`}>
        ✦
      </span>

      <span className={`absolute bottom-[12%] right-[10%] text-3xl ${secondColor} opacity-40`}>
        ✧
      </span>

      {/* Hearts */}
      <span className={`absolute left-[65%] top-[15%] rotate-12 text-2xl ${mainColor} opacity-30`}>
        ♡
      </span>

      <span className={`absolute bottom-[18%] left-[15%] -rotate-12 text-3xl ${secondColor} opacity-40`}>
        ♡
      </span>

      {/* Little decorative curves */}
      <span className={`absolute left-[48%] top-[42%] rotate-12 text-5xl ${mainColor} opacity-20`}>
        ~
      </span>

      <span className={`absolute bottom-[10%] right-[42%] -rotate-12 text-4xl ${secondColor} opacity-30`}>
        〰
      </span>

      {/* Tiny dots */}
      <span className={`absolute left-[82%] top-[43%] text-xl ${mainColor} opacity-40`}>
        ·
      </span>

      <span className={`absolute left-[20%] bottom-[35%] text-2xl ${secondColor} opacity-40`}>
        ·
      </span>
    </div>
  )
}

function Shop() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const {
    cartItems,
    addToCart,
    removeFromCart,
    cartCount,
  } = useCart()

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' ||
      product.category === activeCategory

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF3EF] text-[#593F40]">

      <Navbar />

      <main>

        {/* HERO SECTION */}
        <section className="mx-auto max-w-[1800px] px-5 pb-12 pt-12 sm:px-8 md:px-12 md:pb-16 md:pt-20 lg:px-16">

          <p className="mb-5 text-[12px] uppercase tracking-[0.3em] text-[#A88BAA] lg:text-[12px]">
            THE PAWBERRY COLLECTION
          </p>

          <div className="grid items-end gap-7 md:grid-cols-2 md:gap-10">

            <h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.05em] sm:text-6xl md:text-6xl lg:text-[80px]">
              Little things,
              <br />
              <span className="font-serif italic text-[#D99B98]">
                big happiness.
              </span>
            </h1>

            <div className="flex flex-col gap-4 md:items-end md:pb-2">

              <p className="max-w-md font-serif text-base italic leading-relaxed text-[#795D5D] sm:text-xl md:text-right">
                Thoughtfully chosen essentials for the little companions who make life sweeter.
              </p>

              <p className="text-[12px] uppercase tracking-[0.25em] text-[#A88BAA] md:text-right">
                MADE FOR CATS. CHOSEN WITH LOVE.
              </p>

            </div>

          </div>

          <div className="mt-9 flex items-center justify-between border-y border-[#E9D2CE] py-4 sm:mt-12">

            <p className="text-[10px] uppercase tracking-[0.2em] text-[#263F35] sm:text-[10px] sm:tracking-[0.25em]">
              EVERYDAY JOYS FOR EVERY PAW
            </p>

            <p className="text-[8px] uppercase tracking-[0.2em] text-[#263F35] sm:text-[10px] sm:tracking-[0.25em]">
              EST. WITH LOVE
            </p>

          </div>

        </section>

        {/* FEATURE BANNER */}
        <section className="mx-auto max-w-[1800px] px-4 sm:px-8 md:px-12 lg:px-16">

          <div className="relative isolate min-h-[430px] overflow-hidden rounded-[22px] bg-gradient-to-r from-[#F8EAE6] via-[#F3E3DC] to-[#E9D9CC] sm:min-h-[500px] md:rounded-[28px] md:min-h-[560px]">

            {/* CAT IMAGE */}
            <img
              src="/products/Cat-landscape.png"
              alt="Cat relaxing at home"
              className="absolute inset-0 h-full w-full object-cover object-center scale-x-[-1]"
            />

            {/* SOFT GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F8EAE6] via-[#F8EAE6]/95 via-40% to-transparent" />

            {/* EXTRA SOFT BLEND */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#F3E3DC]/35 via-transparent to-[#F8EAE6]/10" />

            {/* DOODLES */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <PiPawPrintFill className="absolute left-[44%] top-[18%] h-10 w-10 rotate-12 text-[#95666A]/20" />
              <span className="absolute left-[36%] top-[65%] text-3xl text-[#95666A]/30">♡</span>
              <span className="absolute left-[48%] top-[75%] text-2xl text-[#95666A]/30">✧</span>
              <span className="absolute left-[12%] top-[15%] text-2xl text-[#95666A]/20">✳</span>
            </div>

            {/* CONTENT */}
            <div className="relative z-10 flex min-h-[430px] max-w-[650px] flex-col justify-center px-7 py-14 sm:min-h-[500px] sm:px-12 md:min-h-[560px] md:px-14 lg:px-20">

              <p className="mb-6 text-[12px] uppercase tracking-[0.3em] text-[#795D5D] sm:text-[12px]">
                A LITTLE MORE LOVE
              </p>

              <h2 className="font-serif text-5xl leading-[1.08] tracking-tight text-[#68494B] sm:text-6xl lg:text-7xl">
                Everything they
                <br />
                <span className="italic">deserve.</span>
              </h2>

              <p className="mt-6 max-w-sm text-lg leading-6 text-[#795D5D] md:text-md">
                Discover everyday favourites made for happier paws, softer naps and playful little moments.
              </p>

              <a
                href="#products"
                className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#795D5D] pb-2 text-[12px] uppercase tracking-[0.2em] text-[#68494B] transition-all duration-300 hover:gap-5 sm:text-[12px]"
              >
                EXPLORE COLLECTION →
              </a>

            </div>

          </div>

        </section>

        {/* PRODUCT COLLECTION */}
        <section
          id="products"
          className="mx-auto max-w-[1800px] px-5 pb-16 pt-16 sm:px-8 md:px-12 md:pb-24 md:pt-24 lg:px-16"
        >

          {/* HEADING */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:mb-10">

            <div>

              <p className="mb-3 text-[12px] uppercase tracking-[0.3em] text-[#A88BAA]">
                FIND THEIR FAVOURITES
              </p>

              <h2 className="font-serif text-3xl text-[#593F40] sm:text-4xl md:text-5xl">
                Shop all essentials<span className="text-[#F0A18F]">.</span>
              </h2>

              <p className="mt-3 max-w-md text-xs leading-5 text-[#795D5D] sm:text-sm">
                Little comforts, playful discoveries and everyday must-haves.
              </p>

            </div>

            <p className="text-[12px] uppercase tracking-[0.2em] text-[#263F35]">
              {filteredProducts.length} PRODUCTS
            </p>

          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-7 flex gap-2 overflow-x-auto pb-3">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-5 py-3 text-[9px] uppercase tracking-[0.12em] transition-all duration-300 sm:px-6 sm:text-[10px] ${
                  activeCategory === category
                    ? 'border-[#263F35] bg-[#263F35] text-white'
                    : 'border-[#E9D2CE] bg-white/60 text-[#795D5D] hover:border-[#263F35] hover:bg-[#E9D2CE]'
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* SEARCH AND CART */}
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex w-full items-center gap-3 rounded-full border border-[#E9D2CE] bg-white/70 px-5 py-4 transition-colors focus-within:border-[#263F35] sm:max-w-md">

              <span className="text-lg text-[#A88BAA]">
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search your favourites..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-xs text-[#593F40] outline-none placeholder:text-[#B7A3A0]"
              />

            </div>

            <Link
              to="/cart"
              className="flex items-center justify-between gap-3 self-start text-[9px] uppercase tracking-[0.15em] text-[#795D5D] transition-colors hover:text-[#263F35] sm:self-auto"
            >
              VIEW BAG

              <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-[#263F35] px-2 text-white">
                {cartCount}
              </span>

              →
            </Link>

          </div>

          {/* PRODUCT GRID */}
          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-1 gap-x-5 gap-y-10 min-[480px]:grid-cols-2 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">

              {filteredProducts.map((product) => (

                <div key={product.id} className="group min-w-0">

                  {/* PRODUCT IMAGE */}
                  <div
                    className="relative aspect-[4/4.5] overflow-hidden rounded-[20px] sm:rounded-[24px]"
                    style={{ backgroundColor: product.color }}
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {product.tag && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#FAF3EF] px-3 py-2 text-[7px] font-medium uppercase tracking-[0.15em] text-[#263F35] sm:left-5 sm:top-5 sm:px-4 sm:text-[8px]">
                        {product.tag}
                      </span>
                    )}

                    {/* QUANTITY CONTROLS */}
                    {cartItems[product.id] ? (

                      <>
                        <div className="absolute bottom-3 right-3 flex h-10 items-center gap-4 rounded-full bg-[#263F35] px-4 text-white shadow-lg sm:bottom-5 sm:right-5 sm:h-12 sm:gap-5">

                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-xl transition-transform hover:scale-125"
                            aria-label={`Decrease ${product.name} quantity`}
                          >
                            −
                          </button>

                          <span className="min-w-3 text-sm font-medium tabular-nums">
                            {cartItems[product.id]}
                          </span>

                          <button
                            onClick={() => {
                              if (cartItems[product.id] < MAX_PRODUCT_QUANTITY) {
                                addToCart(product.id)
                              }
                            }}
                            disabled={cartItems[product.id] >= MAX_PRODUCT_QUANTITY}
                            className={`text-xl transition-transform ${
                              cartItems[product.id] >= MAX_PRODUCT_QUANTITY
                                ? 'cursor-not-allowed opacity-40'
                                : 'hover:scale-125'
                            }`}
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            +
                          </button>

                        </div>

                        {cartItems[product.id] >= MAX_PRODUCT_QUANTITY && (
                          <span className="absolute bottom-[60px] right-3 rounded-full bg-[#FAF3EF] px-3 py-2 text-[9px] font-medium text-[#80585E] shadow-sm sm:bottom-[75px] sm:right-5">
                            Maximum limit reached
                          </span>
                        )}
                      </>

                    ) : (

                      <button
                        onClick={() => addToCart(product.id)}
                        className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF3EF] text-xl text-[#263F35] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#263F35] hover:text-white sm:bottom-5 sm:right-5 sm:h-12 sm:w-12"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        +
                      </button>

                    )}

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="flex items-start justify-between gap-2 px-1 pt-4 sm:gap-4 sm:pt-5">

                    <div className="min-w-0">

                      <p className="mb-2 text-[8px] uppercase tracking-[0.18em] text-[#A88BAA] sm:text-[9px] sm:tracking-[0.2em]">
                        {product.category}
                      </p>

                      <h3 className="font-serif text-lg text-[#593F40] transition-colors group-hover:text-[#263F35] sm:text-xl">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-[10px] leading-5 text-[#8C7773] sm:text-xs">
                        {product.description}
                      </p>

                    </div>

                    <p className="shrink-0 pt-5 text-xs font-medium text-[#593F40] sm:text-sm">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="rounded-[24px] bg-[#F0E4DF] px-5 py-20 text-center">

              <p className="font-serif text-2xl text-[#593F40] sm:text-3xl">
                No favourites found.
              </p>

              <p className="mt-3 text-xs text-[#795D5D] sm:text-sm">
                Try another search or category.
              </p>

              <button
                onClick={() => {
                  setSearchTerm('')
                  setActiveCategory('All')
                }}
                className="mt-7 rounded-full bg-[#263F35] px-7 py-4 text-[9px] uppercase tracking-[0.15em] text-white transition hover:bg-[#1B3028]"
              >
                VIEW ALL PRODUCTS
              </button>

            </div>

          )}

        </section>

        {/* CLOSING BANNER WITH GIF BACKGROUND */}
        <section className="mx-auto max-w-[1800px] px-4 pb-16 sm:px-8 md:px-12 md:pb-24 lg:px-16">

          <div className="relative isolate overflow-hidden rounded-[22px] bg-[#F0E4DF] px-5 py-12 text-center sm:rounded-[28px] sm:px-10 sm:py-16 md:py-20">

            {/* GIF Background */}
            <img
              src="/products/floating.gif"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 -z-10 h-full w-full object-cover"
            />

            {/* Soft overlay for text readability */}
            <div className="absolute inset-0 -z-10 bg-[#F0E4DF]/60" />

            <div className="relative z-10">

              <p className="mb-4 text-[8px] uppercase tracking-[0.25em] text-[#263F35] sm:text-[9px] sm:tracking-[0.3em]">
                A HAPPY CAT MAKES A HAPPY HOME
              </p>

              <h2 className="font-serif text-3xl leading-tight text-[#593F40] sm:text-4xl md:text-5xl lg:text-6xl">
                Made with love,
                <br />
                for every little paw.
              </h2>

              <p className="mx-auto mt-5 max-w-md text-xs leading-6 text-[#795D5D] sm:text-sm">
                Because they deserve the softest beds, the happiest playtimes and all the little things that make life special.
              </p>

              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#263F35] pb-2 text-[9px] uppercase tracking-[0.16em] text-[#263F35] transition-all hover:gap-5 sm:text-[10px]"
              >
                GET TO KNOW PAWBERRY →
              </Link>

            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default Shop
