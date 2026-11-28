
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useCart } from '../context/CartContext'
import { products } from './Shop'

function Checkout() {
  const { cartItems, clearCart } = useCart()
  const navigate = useNavigate()

  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    pincode: '',
  })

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

  // VALIDATION RULES WITH CORRECT FORMAT EXAMPLES
  const validateField = (name, value) => {
    const trimmedValue = value.trim()

    switch (name) {
      case 'fullName':
        if (!trimmedValue) {
          return 'Please enter your full name (e.g., Rahul Sharma).'
        }
        if (trimmedValue.length < 3) {
          return 'Name must contain at least 3 characters.'
        }
        if (!/^[a-zA-Z\s]+$/.test(trimmedValue)) {
          return 'Use letters and spaces only (e.g., Rahul Sharma).'
        }
        return ''

      case 'phone':
        if (!trimmedValue) {
          return 'Please enter your mobile number.'
        }
        if (!/^[6-9]\d{9}$/.test(trimmedValue)) {
          return 'Enter 10 digits starting with 6, 7, 8 or 9 (e.g., 9876543210).'
        }
        return ''

      case 'email':
        if (!trimmedValue) {
            return 'Please enter your email address.'
        }

        if (
            !/^[a-zA-Z0-9]+([._%+-][a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/.test(trimmedValue)
        ) {
            return 'Enter a valid email (e.g., name@gmail.com).'
        }

        return ''

      case 'address':
        if (!trimmedValue) {
          return 'Please enter your house number and street.'
        }
        if (trimmedValue.length < 5) {
          return 'Enter a complete address (e.g., Flat 201, MG Road).'
        }
        return ''

      case 'city':
        if (!trimmedValue) {
          return 'Please enter your city.'
        }
        if (!/^[a-zA-Z\s]+$/.test(trimmedValue)) {
          return 'Use letters and spaces only (e.g., Mumbai).'
        }
        return ''

      case 'state':
        if (!trimmedValue) {
          return 'Please enter your state.'
        }
        if (!/^[a-zA-Z\s]+$/.test(trimmedValue)) {
          return 'Use letters and spaces only (e.g., Maharashtra).'
        }
        return ''

      case 'pincode':
        if (!trimmedValue) {
          return 'Please enter your PIN code.'
        }
        if (!/^[1-9][0-9]{5}$/.test(trimmedValue)) {
          return 'Enter a valid 6-digit PIN code (e.g., 400001).'
        }
        return ''

      default:
        return ''
    }
  }

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateField(name, value),
      }))
    }
  }

  // VALIDATE ALL REQUIRED FIELDS
  const validateForm = () => {
    const newErrors = {}

    Object.keys(formData).forEach((field) => {
      if (field === 'apartment') return

      const error = validateField(field, formData[field])

      if (error) {
        newErrors[field] = error
      }
    })

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  // HANDLE FORM SUBMISSION
  const handleSubmit = (e) => {
  e.preventDefault()

  if (!validateForm()) {
    setTimeout(() => {
      const firstError = document.querySelector('[data-error="true"]')
      firstError?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }, 100)

    return
  }

  const order = {
    orderId: `PWB${Date.now()}`,
    customer: formData,
    products: cartProducts,
    subtotal,
    total: subtotal,
    paymentMethod,
    orderDate: new Date().toISOString(),
    status: 'Order Placed',
  }

  localStorage.setItem('pawberryOrder', JSON.stringify(order))

  clearCart()

  navigate('/order-confirmation')
}

  // REUSABLE INPUT STYLING
  const inputClass = (field) =>
    `w-full rounded-xl border ${
      errors[field]
        ? 'border-red-500 bg-red-50'
        : 'border-[#DDD8D0] bg-[#FAF9F7]'
    } px-4 py-3 text-sm outline-none transition focus:border-[#829387]`

  // ERROR MESSAGE
  const renderError = (field) =>
    errors[field] ? (
      <p className="mt-2 text-xs leading-5 text-red-600" role="alert">
        {errors[field]}
      </p>
    ) : null

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#171717]">
      <Navbar />

      <main className="px-5 py-12 md:px-14 md:py-16">

        {/* PAGE HEADING */}
        <div className="mb-12">
          <p className="mb-3 text-xs tracking-[0.3em] text-[#829387]">
            ALMOST THERE
          </p>

          <h1 className="font-serif text-5xl text-[#263F35] md:text-6xl">
            Checkout.
          </h1>

          <p className="mt-4 text-base text-gray-500">
            A few details before your little one's goodies arrive.
          </p>
        </div>

        {cartProducts.length === 0 ? (
          <div className="rounded-[24px] bg-[#F1EDE7] px-6 py-16 text-center">
            <h2 className="font-serif text-3xl text-[#263F35]">
              Your bag is empty.
            </h2>

            <p className="mt-3 text-base text-gray-500">
              Add something special before checking out.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-block rounded-full bg-[#263F35] px-8 py-4 text-xs tracking-wider text-white"
            >
              EXPLORE COLLECTION
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">

              {/* CHECKOUT FORM */}
              <div className="space-y-8">

                {/* CUSTOMER DETAILS */}
                <section className="rounded-[22px] border border-[#E8E3DC] bg-white p-6 md:p-8">
                  <h2 className="mb-6 font-serif text-2xl text-[#263F35]">
                    Contact information
                  </h2>

                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* FULL NAME */}
                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-medium">
                        Full name *
                      </label>

                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={(e) => setErrors((prev) => ({
                          ...prev,
                          fullName: validateField('fullName', e.target.value),
                        }))}
                        data-error={!!errors.fullName}
                        placeholder="Enter your full name"
                        className={inputClass('fullName')}
                        aria-invalid={!!errors.fullName}
                      />

                      {renderError('fullName')}
                    </div>

                    {/* PHONE NUMBER - NUMBERS ONLY */}
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Phone number *
                      </label>

                      <input
                        type="text"
                        inputMode="numeric"
                        name="phone"
                        value={formData.phone}
                        onChange={(e) => {
                          const value = e.target.value
                            .replace(/\D/g, '')
                            .slice(0, 10)

                          handleChange({
                            target: { name: 'phone', value },
                          })
                        }}
                        onBlur={(e) => setErrors((prev) => ({
                          ...prev,
                          phone: validateField('phone', e.target.value),
                        }))}
                        data-error={!!errors.phone}
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className={inputClass('phone')}
                        aria-invalid={!!errors.phone}
                      />

                      {renderError('phone')}
                    </div>

                    {/* EMAIL */}
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        Email address *
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={(e) => setErrors((prev) => ({
                          ...prev,
                          email: validateField('email', e.target.value),
                        }))}
                        data-error={!!errors.email}
                        placeholder="you@example.com"
                        className={inputClass('email')}
                        aria-invalid={!!errors.email}
                      />

                      {renderError('email')}
                    </div>

                  </div>
                </section>

                {/* DELIVERY ADDRESS */}
                <section className="rounded-[22px] border border-[#E8E3DC] bg-white p-6 md:p-8">
                  <h2 className="mb-6 font-serif text-2xl text-[#263F35]">
                    Delivery address
                  </h2>

                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* STREET ADDRESS */}
                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-medium">
                        House number and street *
                      </label>

                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        onBlur={(e) => setErrors((prev) => ({
                          ...prev,
                          address: validateField('address', e.target.value),
                        }))}
                        data-error={!!errors.address}
                        placeholder="House no., street, area"
                        className={inputClass('address')}
                        aria-invalid={!!errors.address}
                      />

                      {renderError('address')}
                    </div>

                    {/* APARTMENT / LANDMARK */}
                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-sm font-medium">
                        Apartment / Landmark
                      </label>

                      <input
                        type="text"
                        name="apartment"
                        value={formData.apartment}
                        onChange={handleChange}
                        placeholder="Apartment, suite, landmark (optional)"
                        className={inputClass('apartment')}
                      />
                    </div>

                    {/* CITY */}
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        City *
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        onBlur={(e) => setErrors((prev) => ({
                          ...prev,
                          city: validateField('city', e.target.value),
                        }))}
                        data-error={!!errors.city}
                        placeholder="City"
                        className={inputClass('city')}
                        aria-invalid={!!errors.city}
                      />

                      {renderError('city')}
                    </div>

                    {/* STATE */}
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        State *
                      </label>

                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        onBlur={(e) => setErrors((prev) => ({
                          ...prev,
                          state: validateField('state', e.target.value),
                        }))}
                        data-error={!!errors.state}
                        placeholder="State"
                        className={inputClass('state')}
                        aria-invalid={!!errors.state}
                      />

                      {renderError('state')}
                    </div>

                    {/* PIN CODE - NUMBERS ONLY */}
                    <div>
                      <label className="mb-2 block text-sm font-medium">
                        PIN code *
                      </label>

                      <input
                        type="text"
                        inputMode="numeric"
                        name="pincode"
                        value={formData.pincode}
                        onChange={(e) => {
                          const value = e.target.value
                            .replace(/\D/g, '')
                            .slice(0, 6)

                          handleChange({
                            target: { name: 'pincode', value },
                          })
                        }}
                        onBlur={(e) => setErrors((prev) => ({
                          ...prev,
                          pincode: validateField('pincode', e.target.value),
                        }))}
                        data-error={!!errors.pincode}
                        maxLength={6}
                        placeholder="6-digit PIN code"
                        className={inputClass('pincode')}
                        aria-invalid={!!errors.pincode}
                      />

                      {renderError('pincode')}
                    </div>

                  </div>
                </section>

                {/* PAYMENT METHOD */}
                <section className="rounded-[22px] border border-[#E8E3DC] bg-white p-6 md:p-8">
                  <h2 className="mb-6 font-serif text-2xl text-[#263F35]">
                    Payment method
                  </h2>

                  <div className="space-y-4">

                    {/* CASH ON DELIVERY */}
                    <label className={`flex cursor-pointer items-start gap-4 rounded-xl border p-5 transition ${
                      paymentMethod === 'cod'
                        ? 'border-[#263F35] bg-[#F4F6F2]'
                        : 'border-[#E8E3DC]'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === 'cod'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mt-1 accent-[#263F35]"
                      />

                      <div>
                        <p className="text-base font-semibold text-[#263F35]">
                          Cash on Delivery
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>
                    </label>

                    {/* ONLINE PAYMENT */}
                    <label className={`flex cursor-pointer items-start gap-4 rounded-xl border p-5 transition ${
                      paymentMethod === 'online'
                        ? 'border-[#263F35] bg-[#F4F6F2]'
                        : 'border-[#E8E3DC]'
                    }`}>
                      <input
                        type="radio"
                        name="payment"
                        value="online"
                        checked={paymentMethod === 'online'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mt-1 accent-[#263F35]"
                      />

                      <div>
                        <p className="text-base font-semibold text-[#263F35]">
                          Online Payment
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          UPI, debit card, credit card and net banking.
                        </p>

                        <p className="mt-2 text-xs text-[#95666A]">
                          Online payment will be available soon.
                        </p>
                      </div>
                    </label>

                  </div>
                </section>

              </div>

              {/* ORDER SUMMARY */}
              <aside className="h-fit rounded-[22px] bg-[#F1EDE7] p-6 md:p-8 lg:sticky lg:top-8">

                <h2 className="mb-7 font-serif text-2xl text-[#263F35]">
                  Your order
                </h2>

                <div className="space-y-5 border-b border-[#D8D1C7] pb-6">

                  {cartProducts.map((product) => (
                    <div key={product.id} className="flex items-center gap-4">

                      <div
                        className="h-16 w-16 shrink-0 overflow-hidden rounded-xl"
                        style={{ backgroundColor: product.color }}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-[#263F35]">
                          {product.name}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Qty: {product.quantity}
                        </p>
                      </div>

                      <p className="text-sm font-semibold text-[#263F35]">
                        ₹{(product.price * product.quantity).toLocaleString('en-IN')}
                      </p>

                    </div>
                  ))}

                </div>

                {/* PRICE DETAILS */}
                <div className="space-y-4 border-b border-[#D8D1C7] py-6">

                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span>Calculated later</span>
                  </div>

                </div>

                {/* TOTAL */}
                <div className="flex justify-between py-6 text-lg font-semibold text-[#263F35]">
                  <span>Total</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                {/* PLACE ORDER */}
                <button
                  type="submit"
                  disabled={paymentMethod === 'online'}
                  className={`w-full rounded-full py-4 text-xs tracking-[0.2em] text-white transition ${
                    paymentMethod === 'online'
                      ? 'cursor-not-allowed bg-gray-400'
                      : 'bg-[#263F35] hover:bg-[#405B4B]'
                  }`}
                >
                  {paymentMethod === 'online'
                    ? 'ONLINE PAYMENT COMING SOON'
                    : 'PLACE ORDER'}
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                  Made with love for every paw.
                </p>

              </aside>

            </div>
          </form>
        )}

      </main>
    </div>
  )
}

export default Checkout
