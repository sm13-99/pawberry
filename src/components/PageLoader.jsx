
import { useEffect, useState } from 'react'
import './PageLoader.css'

function PageLoader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Show loader only during the initial website load
    const timer = setTimeout(() => {
      setVisible(false)
    }, 700)

    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="pawberry-loader">
      <div className="loader-cat">
        <div className="cat-tail" />
        <div className="cat-body" />
        <div className="cat-head">
          <div className="cat-ear cat-ear-left" />
          <div className="cat-ear cat-ear-right" />
          <div className="cat-eyes">
            <span />
            <span />
          </div>
          <div className="cat-nose" />
          <div className="cat-mouth" />
          <div className="cat-whiskers left" />
          <div className="cat-whiskers right" />
        </div>
        <div className="cat-paw paw-left" />
        <div className="cat-paw paw-right" />
      </div>

      <h2>Pawberry</h2>
      <p>A little pawsitivity is on its way...</p>

      <div className="loader-paws">
        <span>🐾</span>
        <span>🐾</span>
        <span>🐾</span>
      </div>
    </div>
  )
}

export default PageLoader
