
import { useState } from 'react'

const products = [
  {
    id: 1,
    name: 'Whisker Feast',
    category: 'Food',
    price: 599,
    image: '🥣',
    description: 'Nutritious everyday cat food',
    color: '#F5E8D9',
    tag: 'BESTSELLER',
  },
  {
    id: 2,
    name: 'Cloud Nine Bed',
    category: 'Furniture',
    price: 1299,
    image: '🛏️',
    description: 'A cosy bed for peaceful naps',
    color: '#E8E8DF',
    tag: 'POPULAR',
  },
  {
    id: 3,
    name: 'Playful Paws',
    category: 'Toys',
    price: 349,
    image: '🧶',
    description: 'A playful toy for curious cats',
    color: '#F4E1DD',
    tag: 'NEW',
  },
  {
    id: 4,
    name: 'Daily Groom Kit',
    category: 'Grooming',
    price: 799,
    image: '🪮',
    description: 'Gentle grooming essentials',
    color: '#E4EAE2',
    tag: '',
  },
  {
    id: 5,
    name: 'Little Explorer',
    category: 'Accessories',
    price: 499,
    image: '🎀',
    description: 'Cute everyday cat accessories',
    color: '#F2E6D7',
    tag: '',
  },
  {
    id: 6,
    name: 'Purrfect Bowl',
    category: 'Feeding',
    price: 399,
    image: '🍽️',
    description: 'A stylish feeding bowl',
    color: '#E5E8EC',
    tag: '',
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
  const [cartCount, setCartCount] = useState(0)

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' ||
      product.category === activeCategory

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#171717]">

      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-12 py-6 border-b border-gray-200">

        <a href="/" className="text-[16px] tracking-widest font-bold">
          PAWBERRY
          <span className="block text-[10px] font-normal text-gray-400">
            CAT COLLECTION
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10 text-[11px] tracking-widest">
          <a href="/" className="hover:text-[#E9A66C]">HOME</a>
          <a href="/shop" className="font-bold">SHOP</a>
          <a href="#about">PLAYGROUND</a>
          <a href="#about">ABOUT</a>
        </nav>

        <div className="text-sm">
          🛍️ <span className="text-xs">{cartCount}</span>
        </div>

      </header>

      {/* Shop Intro */}
      <section className="px-6 md:px-14 pt-14 pb-10">

        <p className="text-[10px] tracking-[0.3em] text-gray-500 mb-5">
          THE PAWBERRY COLLECTION / 001
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

          <div>
            <h1 className="text-5xl md:text-7xl font-black tracking-[-0.06em] leading-none">
              Find their
              <br />
              favourites<span className="text-[#F3A0A5]">.</span>
            </h1>

            <p className="mt-5 text-gray-500 font-serif italic text-lg">
              Little things that make their world happier.
            </p>
          </div>

          <p className="text-xs tracking-widest text-gray-500">
            MADE FOR CATS. CHOSEN WITH LOVE.
          </p>

        </div>
      </section>

      {/* Search */}
      <section className="px-6 md:px-14 mb-8">

        <div className="flex flex-col md:flex-row gap-5 justify-between md:items-center">

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-3 rounded-full text-xs transition ${
                  activeCategory === category
                    ? 'bg-[#263F35] text-white'
                    : 'bg-white border border-gray-200 hover:border-black'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64 rounded-full border border-gray-200 bg-white px-5 py-3 text-sm outline-none focus:border-[#263F35]"
          />

        </div>
      </section>

      {/* Products */}
      <section className="px-6 md:px-14 pb-16">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Shop all essentials</h2>
          <p className="text-xs text-gray-500">
            {filteredProducts.length} PRODUCTS
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredProducts.map((product) => (

            <article key={product.id} className="group">

              {/* Product Image */}
              <div
                className="relative h-[300px] rounded-2xl flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: product.color }}
              >

                {product.tag && (
                  <span className="absolute top-5 left-5 bg-white rounded-full px-4 py-2 text-[9px] tracking-widest">
                    {product.tag}
                  </span>
                )}

                <span className="text-8xl transition duration-300 group-hover:scale-110">
                  {product.image}
                </span>

                <button
                  onClick={() => setCartCount((count) => count + 1)}
                  className="absolute bottom-5 right-5 bg-[#263F35] text-white rounded-full w-12 h-12 text-xl hover:bg-black transition"
                  aria-label={`Add ${product.name} to cart`}
                >
                  +
                </button>

              </div>

              {/* Product Details */}
              <div className="flex justify-between items-start mt-4">

                <div>
                  <p className="text-[10px] text-gray-400 tracking-widest uppercase">
                    {product.category}
                  </p>

                  <h3 className="text-lg font-semibold mt-1">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {product.description}
                  </p>
                </div>

                <p className="font-semibold text-sm">
                  ₹{product.price}
                </p>

              </div>

            </article>

          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center py-16 text-gray-500">
            No products found. Try another search.
          </p>
        )}

      </section>

    </div>
  )
}

export default Shop
