
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const isHome = location.pathname === '/'
  const isShop = location.pathname === '/shop'
  const { cartCount } = useCart()
  const isAbout = location.pathname === '/about'
  const isBrand = location.pathname === '/brand'

  const navStyle = (active) =>
    `inline-block transform-gpu transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
     hover:text-[#263F35] hover:scale-110 hover:-translate-y-0.5
     ${active ? 'font-bold text-[#263F35]' : 'font-normal text-[#171717]'}`

  const mobileNavStyle = (active) =>
    `block py-3 text-sm tracking-[0.15em] transition-all duration-300 hover:text-[#557363]
     ${active ? 'font-bold text-[#263F35]' : 'font-normal text-[#171717]'}`

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="relative z-50 flex h-[85px] md:h-[100px] items-center justify-between px-5 md:px-14">

      {/* LOGO */}
      <Link
        to="/"
        onClick={closeMenu}
        className="text-[15px] md:text-[16px] leading-[1.5] tracking-[0.16em]"
      >
        <p className="font-bold">PAWBERRY</p>
        <p className="text-gray-400 text-[10px] md:text-[12px]">
          CAT COLLECTION
        </p>
      </Link>

      {/* DESKTOP NAVBAR */}
      <nav className="absolute left-1/2 top-4 hidden -translate-x-1/2 items-center gap-8 lg:gap-14 rounded-full border border-gray-200 bg-white/80 px-8 lg:px-16 py-6 text-[14px] lg:text-[16px] tracking-[0.2em] lg:flex">

        <Link to="/" className={navStyle(isHome)}>HOME</Link>
        <Link to="/shop" className={navStyle(isShop)}>SHOP</Link>
        <Link to="/playground" className={navStyle(false)}>PLAYGROUND</Link>
        <Link to="/about" className={navStyle(isAbout)}>ABOUT</Link>
        <Link to="/brand" className={navStyle(isBrand)}>BRAND</Link>

      </nav>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3 md:gap-5">

        
{/* CART BUTTON */}
<Link
  to="/cart"
  onClick={closeMenu}
  aria-label={`Shopping cart, ${cartCount} items`}
  className="relative flex h-14 w-14 sm:h-[62px] sm:w-auto sm:px-5 items-center justify-center gap-3 rounded-full border border-gray-200 bg-white text-[#263F35] transition-all duration-300 hover:bg-[#263F35] hover:text-white group"
>
  {/* CAT BASKET ICON */}
  <span className="flex items-center justify-center">
    <svg
      width="32"
      height="32"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M9 19H39L36 42H12L9 19Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M17 20V14C17 10 20 7 24 7C28 7 31 10 31 14V20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M15 23L13 12L22 18M33 23L35 12L26 18"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="27" r="1.5" fill="currentColor" />
      <circle cx="28" cy="27" r="1.5" fill="currentColor" />
      <path
        d="M22 31L24 33L26 31M24 33V35"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  </span>

  {/* CART TEXT - DESKTOP */}
  <span className="hidden sm:inline text-[12px] tracking-wider">
    CART
  </span>

  {/* COUNT - DESKTOP */}
  <span className="hidden sm:flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E9A6A5] px-1 text-[10px] font-semibold text-white">
    {cartCount}
  </span>

  {/* NOTIFICATION - MOBILE */}
  <span className="absolute -right-1 -top-1 flex sm:hidden h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#E9A6A5] px-1 text-[10px] font-bold text-white">
    {cartCount}
  </span>
</Link>



        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex lg:hidden h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border border-gray-200 bg-white transition hover:bg-gray-100"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span
            className={`h-[2px] w-5 bg-[#171717] transition-all duration-300 ${
              menuOpen ? 'translate-y-[4px] rotate-45' : ''
            }`}
          />

          <span
            className={`h-[2px] w-5 bg-[#171717] transition-all duration-300 ${
              menuOpen ? '-translate-y-[4px] -rotate-45' : ''
            }`}
          />
        </button>

      </div>

      {/* MOBILE DROPDOWN */}
      <div
        className={`absolute left-0 right-0 top-full overflow-hidden border-b border-gray-200 bg-[#FAF9F7] shadow-lg transition-all duration-300 lg:hidden ${
          menuOpen
            ? 'max-h-72 opacity-100 visible'
            : 'max-h-0 opacity-0 invisible'
        }`}
      >
        <nav className="flex flex-col px-7 py-4">

          <Link to="/" onClick={closeMenu} className={mobileNavStyle(isHome)}>
            HOME
          </Link>

          <Link to="/shop" onClick={closeMenu} className={mobileNavStyle(isShop)}>
            SHOP
          </Link>

          <Link to="/playground" onClick={closeMenu} className={mobileNavStyle(false)}>
            PLAYGROUND
          </Link>

          <Link to="/about" onClick={closeMenu} className={mobileNavStyle(isAbout)}>
            ABOUT
          </Link>

          <Link to="/brand" onClick={closeMenu} className={mobileNavStyle(isBrand)}> BRAND </Link>

          <div className="mt-3 flex items-center gap-2 border-t border-gray-200 pt-4 text-[11px] font-semibold tracking-widest text-gray-500">
            <span className="text-green-500">●</span>
            ONLINE · 24/7 LOVE
          </div>

        </nav>
      </div>

    </header>
  )
}

export default Navbar
