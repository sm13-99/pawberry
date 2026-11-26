
import { useState } from 'react'
import Navbar from '../components/Navbar'
import { useCart } from '../context/CartContext'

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

function Shop() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  

 const {
  cartItems,
  addToCart,
  removeFromCart,
  cartCount,
} = useCart()


  // Filter products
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
    <div className="min-h-screen bg-[#FAF9F7] text-[#171717]">

      {/* NAVBAR */}
      <Navbar />

      <main className="px-5 md:px-14">

        {/* PAGE INTRODUCTION */}
        <section className="relative mb-10 mt-10 md:mt-12">

          <p className="mb-6 text-[10px] tracking-[0.35em] text-[#667C70]">
            THE PAWBERRY COLLECTION / 001
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <h1 className="text-5xl font-extrabold leading-[1.02] tracking-[-0.06em] md:text-7xl lg:text-[76px]">
              Little things,
              <br />
              big <span className="text-[#E9A6A5]">happiness.</span>
            </h1>

            <p className="mb-2 text-right text-[10px] leading-5 tracking-[0.2em] text-[#667C70]">
              MADE FOR CATS.
              <br />
              CHOSEN WITH LOVE.
            </p>

          </div>

          <p className="mt-5 font-serif text-base italic text-[#6F6A65] md:text-lg">
            Thoughtfully chosen essentials for your little companions.
          </p>

        </section>


        {/* CAT COLLECTION BANNER */}
        <section className="relative my-10 h-[220px] overflow-hidden rounded-[22px] bg-[#263F35] md:h-[250px]">

          <div className="grid h-full grid-cols-2">

            {/* BANNER TEXT */}
            <div className="relative z-10 flex flex-col justify-center px-5 md:px-10">

              <p className="mb-3 text-[9px] tracking-[0.35em] text-[#E9CDBB] md:text-[10px]">
                A LITTLE MORE LOVE
              </p>

              <h2 className="font-serif text-3xl leading-tight text-white md:text-4xl lg:text-5xl">
                Everything they
                <br />
                deserve.
              </h2>

              <p className="mt-3 max-w-sm text-[10px] leading-5 text-white/75 md:text-sm">
                Discover everyday favourites made for happier paws.
              </p>

            </div>

            {/* CAT IMAGE */}
            <div className="relative h-full">

              <img
                src="/products/cat-banner.png"
                alt="Beautiful cat relaxing at home"
                className="h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#263F35] via-[#263F35]/20 to-transparent" />

            </div>

          </div>

        </section>


        {/* PRODUCT COLLECTION */}
        <section id="products" className="pb-20 pt-1">

          {/* COLLECTION HEADING */}
          <div className="mb-7 flex items-end justify-between">

            <div>
              <p className="mb-2 text-[9px] tracking-[0.3em] text-[#829387]">
                EXPLORE OUR COLLECTION
              </p>

              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Shop all essentials
              </h2>
            </div>

            <p className="text-[10px] tracking-[0.15em] text-[#667C70]">
              {filteredProducts.length} PRODUCTS
            </p>

          </div>


          {/* CATEGORY FILTERS */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-5 py-3 text-[10px] transition-all duration-300 hover:-translate-y-0.5 ${
                  activeCategory === category
                    ? 'border-[#263F35] bg-[#263F35] text-white shadow-md'
                    : 'border-gray-200 bg-white text-[#333] hover:border-[#263F35] hover:text-[#263F35]'
                }`}
              >
                {category}
              </button>

            ))}

          </div>


          {/* SEARCH + CART */}
          <div className="mb-8 flex items-center gap-3">

            <div className="flex flex-1 items-center rounded-full border border-gray-200 bg-white px-5 py-4 transition-all duration-300 focus-within:border-[#263F35]">

              <span className="mr-3 text-sm text-gray-400">
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search your favourites..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-xs outline-none placeholder:text-gray-400"
              />

            </div>

            <div className="whitespace-nowrap rounded-full bg-[#263F35] px-5 py-4 text-[10px] tracking-wider text-white">
              CART ({cartCount})
            </div>

          </div>


          {/* PRODUCT GRID */}
          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

              {filteredProducts.map((product) => (

                <div
                  key={product.id}
                  className="group overflow-hidden rounded-[20px]"
                >

                  {/* PRODUCT IMAGE */}
                  <div
                    className="relative h-[320px] overflow-hidden rounded-[20px] sm:h-[300px] lg:h-[340px]"
                    style={{ backgroundColor: product.color }}
                  >

                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {product.tag && (

                      <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-[9px] font-semibold tracking-wider text-[#171717]">
                        {product.tag}
                      </span>

                    )}


                    {/* ADD / QUANTITY SELECTOR */}
                    {cartItems[product.id] ? (

                      <div className="absolute bottom-4 right-4 flex h-11 items-center gap-4 rounded-full bg-[#263F35] px-4 text-white shadow-lg">

                        {/* DECREASE QUANTITY */}
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-xl transition-transform duration-200 hover:scale-125"
                          aria-label={`Decrease ${product.name} quantity`}
                        >
                          −
                        </button>

                        {/* QUANTITY */}
                        <span className="min-w-3 text-sm font-semibold tabular-nums">
                          {cartItems[product.id]}
                        </span>

                        {/* INCREASE QUANTITY */}
                        <button
                          onClick={() => addToCart(product.id)}
                          className="text-xl transition-transform duration-200 hover:scale-125"
                          aria-label={`Increase ${product.name} quantity`}
                        >
                          +
                        </button>

                      </div>

                    ) : (

                      <button
                        onClick={() => addToCart(product.id)}
                        className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-[#263F35] shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#263F35] hover:text-white"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        +
                      </button>

                    )}

                  </div>


                  {/* PRODUCT DETAILS */}
                  <div className="flex items-start justify-between gap-3 px-1 pt-5">

                    <div>

                      <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#829387]">
                        {product.category}
                      </p>

                      <h3 className="text-base font-semibold text-[#263F35]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-xs text-gray-500">
                        {product.description}
                      </p>

                    </div>

                    <p className="pt-5 text-sm font-semibold">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="rounded-2xl bg-[#F1EDE7] py-20 text-center">

              <p className="font-serif text-2xl text-[#263F35]">
                No favourites found.
              </p>

              <p className="mt-3 text-sm text-gray-500">
                Try another search or category.
              </p>

              <button
                onClick={() => {
                  setSearchTerm('')
                  setActiveCategory('All')
                }}
                className="mt-6 rounded-full bg-[#263F35] px-6 py-3 text-xs text-white transition hover:bg-[#405B4B]"
              >
                VIEW ALL PRODUCTS
              </button>

            </div>

          )}

        </section>

      </main>


      {/* FOOTER */}
      <footer className="border-t border-gray-200 px-5 py-8 md:px-14">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm font-bold tracking-[0.2em]">
              PAWBERRY
            </p>

            <p className="mt-1 text-[9px] tracking-[0.2em] text-gray-400">
              CAT COLLECTION
            </p>
          </div>

          <p className="text-[10px] tracking-wider text-gray-400">
            MADE WITH LOVE FOR EVERY PAW.
          </p>

        </div>

      </footer>

    </div>
  )
}

export default Shop
