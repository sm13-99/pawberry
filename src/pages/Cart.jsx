
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from './Shop'

const MAX_PRODUCT_QUANTITY = 15

function Cart() {
  const { cartItems, addToCart, removeFromCart, cartCount } = useCart()

  const cartProducts = Object.entries(cartItems)
    .map(([id, quantity]) => {
      const product = products.find((item) => item.id === Number(id))

      return product ? { ...product, quantity } : null
    })
    .filter(Boolean)

  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#171717]">

      <Navbar />

      <main className="px-5 py-12 md:px-14 md:py-16">

        {/* PAGE HEADING */}
        <div className="mb-12">
          <p className="mb-3 text-[12px] tracking-[0.35em] text-[#829387]">
            YOUR PAWBERRY SELECTION
          </p>

          <h1 className="font-serif text-5xl text-[#263F35] md:text-6xl">
            Your shopping bag.
          </h1>

          <p className="mt-4 text-base text-gray-500">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
          </p>
        </div>

        {cartProducts.length === 0 ? (

          /* EMPTY CART */
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-[24px] bg-[#F1EDE7] px-6 text-center">

            <span className="mb-6 text-5xl">🐾</span>

            <h2 className="font-serif text-3xl text-[#263F35]">
              Your bag is waiting.
            </h2>

            <p className="mt-3 max-w-sm text-base leading-6 text-gray-500">
              Looks like you haven't added anything yet.
              Let's find something special for your furry friend.
            </p>

            <Link
              to="/shop"
              className="mt-8 rounded-full bg-[#263F35] px-8 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#405B4B]"
            >
              EXPLORE COLLECTION
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_350px]">

            {/* CART PRODUCTS */}
            <section>

              <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
                <h2 className="text-base font-semibold tracking-wider">
                  YOUR ITEMS
                </h2>

                <span className="text-md text-gray-500">
                  {cartCount} ITEMS
                </span>
              </div>

              <div className="space-y-5">

                {cartProducts.map((product) => (

                  <div
                    key={product.id}
                    className="flex gap-4 border-b border-gray-200 pb-5 sm:gap-6"
                  >

                    {/* PRODUCT IMAGE */}
                    <div
                      className="h-28 w-28 shrink-0 overflow-hidden rounded-xl sm:h-36 sm:w-36"
                      style={{ backgroundColor: product.color }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* PRODUCT DETAILS */}
                    <div className="flex flex-1 flex-col justify-between py-1">

                      <div>
                        <p className="mb-2 text-[14px] uppercase tracking-[0.2em] text-[#829387]">
                          {product.category}
                        </p>

                        <h3 className="text-lg font-semibold text-[#263F35] sm:text-lg">
                          {product.name}
                        </h3>

                        <p className="mt-2 text-lg text-gray-500">
                          ₹{product.price.toLocaleString('en-IN')} each
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">

                        {/* QUANTITY CONTROL */}
                        <div className="flex h-9 items-center gap-4 rounded-full border border-gray-200 bg-white px-3">

                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-xl text-[#263F35] transition hover:scale-125"
                            aria-label={`Decrease ${product.name} quantity`}
                          >
                            −
                          </button>

                          <span className="min-w-3 text-md font-semibold tabular-nums">
                            {product.quantity}
                          </span>

                          <button
                            onClick={() => addToCart(product.id)}
                            disabled={product.quantity >= MAX_PRODUCT_QUANTITY}
                            className={`text-xl text-[#263F35] transition ${
                              product.quantity >= MAX_PRODUCT_QUANTITY
                                ? 'cursor-not-allowed opacity-40'
                                : 'hover:scale-125'
                            }`}
                            aria-label={`Increase ${product.name} quantity`}
                          >
                            +
                          </button>

                        </div>

                        {/* ITEM TOTAL */}
                        <p className="text-base font-semibold text-[#263F35]">
                          ₹{(product.price * product.quantity).toLocaleString('en-IN')}
                        </p>

                      </div>

                      {/* MAXIMUM QUANTITY MESSAGE */}
                      {product.quantity >= MAX_PRODUCT_QUANTITY && (
                        <p className="mt-2 text-md font-medium text-[#95666A]">
                          Maximum limit of 15 reached for this product.
                        </p>
                      )}

                    </div>

                  </div>

                ))}

              </div>

              <Link
                to="/shop"
                className="mt-8 inline-flex items-center gap-2 text-sm tracking-wider text-[#263F35] transition hover:gap-4"
              >
                ← CONTINUE SHOPPING
              </Link>

            </section>

            {/* ORDER SUMMARY */}
            <aside className="h-fit rounded-[22px] bg-[#F1EDE7] p-6 md:p-8">

              <h2 className="mb-7 font-serif text-2xl text-[#263F35]">
                Order summary
              </h2>

              <div className="space-y-4 border-b border-[#D8D1C7] pb-6">

                <div className="flex justify-between text-base text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-base text-gray-600">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>

              </div>

              <div className="flex justify-between py-6 text-lg font-semibold text-[#263F35]">
                <span>Total</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              <Link
                to="/checkout"
                className="block w-full rounded-full bg-[#263F35] py-4 text-center text-xs tracking-[0.2em] text-white transition hover:bg-[#405B4B]"
              >
                PROCEED TO CHECKOUT
              </Link>

              <p className="mt-4 text-center text-md leading-5 text-gray-500">
                Your little one's happiness is just a few steps away.
              </p>

            </aside>

          </div>

        )}

      </main>

    </div>
  )
}

export default Cart
