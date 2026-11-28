import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'

function OrderConfirmation() {
  const savedOrder = localStorage.getItem('pawberryOrder')
  const order = savedOrder ? JSON.parse(savedOrder) : null

  if (!order) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#FAF9F7] flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl font-semibold text-[#263F35]">
            No order found
          </h1>
          <Link
            to="/shop"
            className="mt-6 rounded-full bg-[#263F35] px-8 py-3 text-white"
          >
            Explore Shop
          </Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#FAF9F7] px-5 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#E5EFE7] text-4xl">
            ✓
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#80585E]">
            Pawberry Orders
          </p>

          <h1 className="text-3xl font-semibold text-[#263F35] md:text-4xl">
            Thank you for your order!
          </h1>

          <p className="mt-4 text-gray-600">
            Your order has been placed successfully. We're getting your
            furry friend's goodies ready!
          </p>

          <div className="mt-10 rounded-2xl bg-white p-6 text-left shadow-sm">
            <p className="text-sm text-gray-500">Order Number</p>
            <h2 className="mt-1 text-xl font-bold text-[#263F35]">
              {order.orderId}
            </h2>

            <div className="my-6 border-t border-gray-100" />

            <h3 className="font-semibold text-[#263F35]">
              Delivery Details
            </h3>

            <p className="mt-3 text-gray-700">{order.customer.fullName}</p>
            <p className="text-sm text-gray-500">{order.customer.phone}</p>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              {order.customer.address}
              {order.customer.apartment && `, ${order.customer.apartment}`}
              <br />
              {order.customer.city}, {order.customer.state} - {order.customer.pincode}
            </p>

            <div className="my-6 border-t border-gray-100" />

            <h3 className="font-semibold text-[#263F35]">
              Order Summary
            </h3>

            <div className="mt-4 space-y-4">
              {order.products.map((product) => (
                <div
                  key={product.id}
                  className="flex justify-between gap-4 text-sm"
                >
                  <span className="text-gray-700">
                    {product.name} × {product.quantity}
                  </span>
                  <span className="font-medium text-[#263F35]">
                    ₹{(product.price * product.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="my-6 border-t border-gray-100" />

            <div className="flex justify-between text-lg font-bold text-[#263F35]">
              <span>Total</span>
              <span>₹{order.total.toLocaleString('en-IN')}</span>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Payment Method: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
            </p>
          </div>

          <Link
            to="/shop"
            className="mt-8 inline-flex rounded-full bg-[#263F35] px-9 py-3 font-medium text-white transition hover:bg-[#385849]"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    </>
  )
}

export default OrderConfirmation