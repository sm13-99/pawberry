
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from './Shop'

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
          <p className="mb-3 text-[10px] tracking-[0.35em] text-[#829387]">
            YOUR PAWBERRY SELECTION
          </p>

          <h1 className="font-serif text-5xl text-[#263F35] md:text-6xl">
            Your shopping bag.
          </h1>

          <p className="mt-4 text-sm text-gray-500">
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

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
              Looks like you haven't added anything yet.
              Let's find something special for your furry friend.
            </p>

            <Link
              to="/shop"
              className="mt-8 rounded-full bg-[#263F35] px-8 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#405B4B]"
            >
              EXPLORE COLLECTION
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_350px]">

            {/* CART PRODUCTS */}
            <section>

              <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
                <h2 className="text-sm font-semibold tracking-wider">
                  YOUR ITEMS
                </h2>

                <span className="text-xs text-gray-500">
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
                        <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-[#829387]">
                          {product.category}
                        </p>

                        <h3 className="text-sm font-semibold text-[#263F35] sm:text-base">
                          {product.name}
                        </h3>

                        <p className="mt-2 text-xs text-gray-500">
                          ₹{product.price.toLocaleString('en-IN')} each
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3">

                        {/* QUANTITY CONTROL */}
                        <div className="flex h-9 items-center gap-4 rounded-full border border-gray-200 bg-white px-3">

                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="text-lg text-[#263F35]"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span className="min-w-3 text-xs font-semibold">
                            {product.quantity}
                          </span>

                          <button
                            onClick={() => addToCart(product.id)}
                            className="text-lg text-[#263F35]"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>

                        </div>

                        {/* ITEM TOTAL */}
                        <p className="text-sm font-semibold text-[#263F35]">
                          ₹{(product.price * product.quantity).toLocaleString('en-IN')}
                        </p>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

              <Link
                to="/shop"
                className="mt-8 inline-flex items-center gap-2 text-xs tracking-wider text-[#263F35] transition hover:gap-4"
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

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>

              </div>

              <div className="flex justify-between py-6 text-base font-semibold text-[#263F35]">
                <span>Total</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              <button
                disabled
                className="w-full cursor-not-allowed rounded-full bg-[#263F35] py-4 text-[10px] tracking-[0.2em] text-white opacity-70"
              >
                CHECKOUT COMING SOON
              </button>

              <p className="mt-4 text-center text-[10px] leading-5 text-gray-500">
                Your little one's happiness is just a few steps away.
              </p>

            </aside>

          </div>

        )}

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

export default Cart
