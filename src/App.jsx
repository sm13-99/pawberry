
import { Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import { useCart } from './context/CartContext'
import { products } from './pages/Shop'
import { PiPawPrintFill } from 'react-icons/pi'

const MAX_PRODUCT_QUANTITY = 15

const categories = [
  {
    name: 'Food',
    subtitle: 'Goodness in every bite',
    image: '/products/food.png',
    color: '#F2E4D6',
  },
  {
    name: 'Toys',
    subtitle: 'Let the fun begin',
    image: '/products/toy.png',
    color: '#F3E1DE',
  },
  {
    name: 'Furniture',
    subtitle: 'For cosy little naps',
    image: '/products/bed.png',
    color: '#E6E9DF',
  },
  {
    name: 'Grooming',
    subtitle: 'A little everyday care',
    image: '/products/grooming.png',
    color: '#E5EBE3',
  },
  {
    name: 'Accessories',
    subtitle: 'Little things they love',
    image: '/products/accessories.png',
    color: '#F1E5D8',
  },
  {
    name: 'Feeding',
    subtitle: 'Made for happy mealtimes',
    image: '/products/bowl.png',
    color: '#E5E8EC',
  },
]

function App() {
  const { cartItems, addToCart, removeFromCart } = useCart()

  const bestsellers = products.filter(
    (product) =>
      product.tag === 'BESTSELLER' ||
      product.tag === 'POPULAR' ||
      product.tag === 'NEW'
  )

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F7] text-[#263F35]">

      <Navbar />

      <main>

        {/* ANNOUNCEMENT BAR */}
        <div className="bg-[#263F35] px-4 py-3 text-center text-[10px] tracking-[0.16em] text-white sm:text-xs">
          LITTLE JOYS, BIG LOVE — WELCOME TO PAWBERRY
        </div>

        
{/* FULL-SCREEN HERO SECTION */}
<section className="relative flex min-h-[calc(100svh-120px)] w-full items-center overflow-hidden bg-[#FAF9F7]">

  {/* FULL BACKGROUND IMAGE — NO GRADIENT */}
  <img
    src="/pawberry-hero-art.png"
    alt="Two adventurous Pawberry cats"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />

  {/* LEFT CONTENT */}
  <div className="relative z-10 w-full px-6 py-16 sm:px-10 md:px-14 lg:px-20">

    <div className="max-w-[680px]">

      <p className="mb-6 text-[10px] font-semibold tracking-[0.3em] text-[#95666A] sm:text-xs">
        CHARACTER / STORIES / LITTLE JOYS
      </p>

      <h1 className="text-[clamp(52px,8vw,110px)] font-black leading-[0.98] tracking-[-0.075em] text-[#263F35]">
        tiny
        <br />
        creatures,
        <br />
        big stories<span className="text-[#F0A18F]">.</span>
      </h1>

      <p className="mt-7 max-w-md font-serif text-lg italic leading-relaxed text-[#795D5D] sm:text-xl md:text-2xl">
        Everything your little companion loves.
        Made with care, chosen with love.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">

        <Link
          to="/shop"
          className="inline-flex items-center gap-5 rounded-full bg-[#263F35] px-7 py-4 text-[10px] font-medium tracking-[0.15em] text-white transition hover:bg-[#405E4C] sm:px-9 sm:py-5 sm:text-xs"
        >
          SHOP THE COLLECTION
          <span className="text-lg">→</span>
        </Link>

        {/*<Link
          to="/about"
          className="border-b border-[#80585E] pb-2 text-[10px] font-medium tracking-[0.15em] text-[#80585E] transition hover:text-[#263F35] sm:text-xs"
        >
          OUR STORY
        </Link> */}

      </div>

      <div className="mt-10 flex items-center gap-3 text-[9px] tracking-[0.17em] text-[#8C7773] md:text-[12px]">
        <PiPawPrintFill className="text-lg text-[#95666A]" />
        MADE FOR CATS. CHOSEN WITH LOVE.
      </div>

    </div>

  </div>

</section>


        {/* TRUST / BENEFITS STRIP */}
        <section className="border-y border-[#E9D2CE] bg-[#F5EEE8] px-5 py-6 sm:px-10">

          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 text-center md:grid-cols-4">

            {[
              ['♡', 'THOUGHTFULLY CHOSEN'],
              ['✳', 'EVERYDAY ESSENTIALS'],
              ['✧', 'MADE FOR LITTLE JOYS'],
              ['🐾', 'A PAW-FECT EXPERIENCE'],
            ].map(([icon, label]) => (

              <div key={label} className="flex items-center justify-center gap-2">
                <span className="text-xl text-[#95666A]">{icon}</span>

                <span className="text-[8px] font-medium tracking-[0.12em] text-[#795D5D] sm:text-[12px]">
                  {label}
                </span>
              </div>

            ))}

          </div>

        </section>

        {/* SHOP BY CATEGORY */}
        <section className="mx-auto max-w-[1800px] px-5 py-16 sm:px-10 md:px-14 md:py-24 lg:px-20">

          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div>
              <p className="mb-3 text-[12px] tracking-[0.28em] text-[#A88BAA]">
                A LITTLE SOMETHING FOR EVERY PAW
              </p>

              <h2 className="font-serif text-4xl text-[#593F40] sm:text-5xl">
                Explore their world<span className="text-[#F0A18F]">.</span>
              </h2>
            </div>

            <Link
              to="/shop"
              className="w-fit border-b border-[#263F35] pb-2 text-[10px] tracking-[0.1em] text-[#263F35] transition hover:tracking-[0.2em]"
            >
              VIEW ALL CATEGORIES →
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">

            {categories.map((category) => (

              <Link
                key={category.name}
                to="/shop"
                className="group min-w-0"
              >

                <div
                  className="relative aspect-square overflow-hidden rounded-[20px] sm:rounded-[24px]"
                  style={{ backgroundColor: category.color }}
                >

                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF9F7] text-lg text-[#263F35] shadow-sm transition group-hover:bg-[#263F35] group-hover:text-white">
                    →
                  </span>

                </div>

                <h3 className="mt-4 font-serif text-lg text-[#593F40] transition group-hover:text-[#95666A] sm:text-xl">
                  {category.name}
                </h3>

                <p className="mt-1 text-[10px] text-[#8C7773] sm:text-xs">
                  {category.subtitle}
                </p>

              </Link>

            ))}

          </div>

        </section>

        {/* BESTSELLERS */}
        <section className="bg-[#F3EAE4] px-5 py-16 sm:px-10 md:px-14 md:py-24 lg:px-20">

          <div className="mx-auto max-w-[1640px]">

            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

              <div>
                <p className="mb-3 text-[10px] tracking-[0.28em] text-[#A88BAA]">
                  THE LITTLE CROWD FAVOURITES
                </p>

                <h2 className="font-serif text-4xl text-[#593F40] sm:text-5xl">
                  Loved by little paws<span className="text-[#F0A18F]">.</span>
                </h2>

                <p className="mt-3 max-w-md text-xs leading-6 text-[#795D5D] sm:text-sm">
                  Discover the favourites that bring a little extra happiness to everyday moments.
                </p>
              </div>

              <Link
                to="/shop"
                className="w-fit border-b border-[#263F35] pb-2 text-[10px] tracking-[0.15em] text-[#263F35]"
              >
                SHOP EVERYTHING →
              </Link>

            </div>

            <div className="grid grid-cols-1 gap-7 min-[480px]:grid-cols-2 lg:grid-cols-3">

              {bestsellers.map((product) => (

                <article key={product.id} className="group min-w-0">

                  <div
                    className="relative aspect-[4/4.2] overflow-hidden rounded-[22px]"
                    style={{ backgroundColor: product.color }}
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />

                    {product.tag && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#FAF9F7] px-4 py-2 text-[8px] tracking-[0.13em] text-[#263F35]">
                        {product.tag}
                      </span>
                    )}

                    {cartItems[product.id] ? (

                      <div className="absolute bottom-4 right-4 flex h-11 items-center gap-5 rounded-full bg-[#263F35] px-5 text-white shadow-lg">

                        <button
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="text-xl"
                        >
                          −
                        </button>

                        <span className="min-w-3 text-sm tabular-nums">
                          {cartItems[product.id]}
                        </span>

                        <button
                          onClick={() => {
                            if (cartItems[product.id] < MAX_PRODUCT_QUANTITY) {
                              addToCart(product.id)
                            }
                          }}
                          disabled={cartItems[product.id] >= MAX_PRODUCT_QUANTITY}
                          aria-label={`Increase ${product.name} quantity`}
                          className="text-xl disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          +
                        </button>

                      </div>

                    ) : (

                      <button
                        onClick={() => addToCart(product.id)}
                        aria-label={`Add ${product.name} to cart`}
                        className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF9F7] text-2xl text-[#263F35] shadow-md transition hover:bg-[#263F35] hover:text-white"
                      >
                        +
                      </button>

                    )}

                  </div>

                  <div className="flex items-start justify-between gap-3 px-1 pt-4">

                    <div>
                      <p className="mb-2 text-[9px] tracking-[0.18em] text-[#A88BAA]">
                        {product.category.toUpperCase()}
                      </p>

                      <h3 className="font-serif text-xl text-[#593F40]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-xs text-[#8C7773]">
                        {product.description}
                      </p>
                    </div>

                    <p className="pt-5 text-sm font-medium text-[#593F40]">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* PROMOTIONAL BANNER */}
        <section className="mx-auto max-w-[1800px] px-5 py-16 sm:px-10 md:px-14 md:py-24 lg:px-20">

          <div className="relative min-h-[440px] overflow-hidden rounded-[25px] bg-[#E9D2CE] sm:min-h-[500px]">

            <img
              src="/products/Cat-landscape.png"
              alt="A relaxed cat enjoying a cosy home"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#F5E6DF] via-[#F5E6DF]/90 via-50% to-transparent" />

            <div className="relative z-10 flex min-h-[440px] max-w-[650px] flex-col justify-center px-7 py-14 sm:min-h-[500px] sm:px-12 md:px-16">

              <p className="mb-5 text-[10px] tracking-[0.25em] text-[#95666A]">
                A LITTLE MORE LOVE
              </p>

              <h2 className="font-serif text-5xl leading-[1.08] text-[#593F40] sm:text-6xl md:text-7xl">
                Because
                <br />
                they deserve
                <br />
                <span className="italic">the best.</span>
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-[#795D5D]">
                From playful discoveries to cosy little comforts, find the things that make their world a happier place.
              </p>

              <Link
                to="/shop"
                className="mt-8 inline-flex w-fit items-center gap-5 rounded-full bg-[#263F35] px-8 py-4 text-[10px] tracking-[0.15em] text-white transition hover:bg-[#405E4C]"
              >
                DISCOVER PAWBERRY
                <span className="text-lg">→</span>
              </Link>

            </div>

          </div>

        </section>

        {/* WHY PAWBERRY */}
        <section className="bg-[#263F35] px-5 py-16 text-[#FAF3EF] sm:px-10 md:px-14 md:py-24 lg:px-20">

          <div className="mx-auto max-w-[1400px]">

            <div className="mx-auto max-w-2xl text-center">

              <p className="mb-4 text-[10px] tracking-[0.3em] text-[#E9D2CE]">
                A LITTLE ABOUT US
              </p>

              <h2 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
                Small paws,
                <br />
                <span className="italic text-[#E9B9AE]">big personalities.</span>
              </h2>

              <p className="mt-6 text-sm leading-7 text-[#E5DCD4]">
                We believe every little companion deserves a life filled with comfort, care and playful moments. Pawberry brings together everyday essentials and thoughtful finds to make those moments even sweeter.
              </p>

              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-4 border-b border-[#E9D2CE] pb-2 text-[10px] tracking-[0.17em] text-white transition hover:gap-6"
              >
                GET TO KNOW PAWBERRY →
              </Link>

            </div>

            <div className="mt-16 grid gap-10 border-t border-white/20 pt-12 sm:grid-cols-3">

              {[
                {
                  icon: '♡',
                  title: 'Chosen with care',
                  description: 'Thoughtful essentials for your companion’s everyday life.',
                },
                {
                  icon: '✧',
                  title: 'Made for little joys',
                  description: 'Products that make playtime, mealtime and nap time special.',
                },
                {
                  icon: '🐾',
                  title: 'Celebrating every paw',
                  description: 'Because every cat has a personality worth celebrating.',
                },
              ].map((item) => (

                <div key={item.title} className="text-center">

                  <span className="text-4xl text-[#E9B9AE]">
                    {item.icon}
                  </span>

                  <h3 className="mt-5 font-serif text-2xl">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-[#E5DCD4]">
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* FINAL SHOPPING CTA */}
        <section className="px-5 py-20 text-center sm:px-10 md:py-28">

          <PiPawPrintFill className="mx-auto mb-5 text-4xl text-[#D99B98]" />

          <p className="mb-4 text-[10px] tracking-[0.28em] text-[#A88BAA]">
            YOUR LITTLE COMPANION WILL LOVE IT
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#593F40] sm:text-5xl md:text-6xl">
            Ready for a little
            <br />
            <span className="italic text-[#95666A]">more happiness?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-[#795D5D]">
            Explore the Pawberry collection and find something special for your favourite little friend.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-5 rounded-full bg-[#263F35] px-9 py-5 text-[10px] tracking-[0.17em] text-white transition hover:bg-[#405E4C]"
          >
            EXPLORE THE SHOP
            <span className="text-lg">→</span>
          </Link>

          <div className="mt-8 text-[10px] tracking-[0.15em] text-[#A88BAA]">
            MADE WITH LOVE, FOR EVERY LITTLE PAW ♡
          </div>

        </section>

      </main>
    </div>
  )
}

export default App
