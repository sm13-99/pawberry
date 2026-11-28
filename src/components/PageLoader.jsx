
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './PageLoader.css'

function PageLoader() {
  const location = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let showTimer
    let hideTimer
    let fallbackTimer
    let observer
    let finished = false

    const images = new Set()
    const cleanups = []

    const finish = () => {
      if (finished) return
      finished = true

      clearTimeout(showTimer)
      clearTimeout(fallbackTimer)
      observer?.disconnect()

      cleanups.forEach(cleanup => cleanup())

      hideTimer = setTimeout(() => {
        setVisible(false)
      }, 400)
    }

    setVisible(false)

    showTimer = setTimeout(() => {
      if (!finished) setVisible(true)
    }, 300)

    const checkImages = () => {
      const pending = [...document.images].filter(
        image => !image.complete
      )

      if (pending.length === 0) {
        finish()
        return
      }

      pending.forEach(image => {
        if (images.has(image)) return

        images.add(image)

        const handleLoad = () => {
          if ([...document.images].every(img => img.complete)) {
            finish()
          }
        }

        image.addEventListener('load', handleLoad)
        image.addEventListener('error', handleLoad)

        cleanups.push(() => {
          image.removeEventListener('load', handleLoad)
          image.removeEventListener('error', handleLoad)
        })
      })
    }

    const startTimer = setTimeout(() => {
      checkImages()

      observer = new MutationObserver(checkImages)
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src']
      })
    }, 0)

    fallbackTimer = setTimeout(finish, 10000)

    return () => {
      finished = true
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
      clearTimeout(fallbackTimer)
      clearTimeout(startTimer)
      observer?.disconnect()
      cleanups.forEach(cleanup => cleanup())
    }
  }, [location.pathname])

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
