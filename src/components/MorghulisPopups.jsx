import { useEffect, useState } from 'react'

const MIN_GAP_MS = 1800
const MAX_GAP_MS = 3400

function randomGap() {
  return Math.floor(Math.random() * (MAX_GAP_MS - MIN_GAP_MS + 1)) + MIN_GAP_MS
}

function randomPosition() {
  return {
    left: `${12 + Math.random() * 72}%`,
    top: `${12 + Math.random() * 70}%`,
  }
}

function MorghulisPopups() {
  const [popups, setPopups] = useState([])

  useEffect(() => {
    let running = true
    let timeoutId = null

    const schedule = () => {
      timeoutId = setTimeout(() => {
        if (!running) {
          return
        }

        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
        const popup = {
          id,
          ...randomPosition(),
          rotate: -8 + Math.random() * 16,
        }

        setPopups((current) => [...current.slice(-3), popup])

        setTimeout(() => {
          setPopups((current) => current.filter((item) => item.id !== id))
        }, 2800)

        schedule()
      }, randomGap())
    }

    schedule()

    return () => {
      running = false
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {popups.map((popup) => (
        <div
          key={popup.id}
          className="morghulis-popup"
          style={{
            left: popup.left,
            top: popup.top,
            transform: `translate(-50%, -50%) rotate(${popup.rotate}deg)`,
          }}
        >
          Valar Morghulis
        </div>
      ))}
    </div>
  )
}

export default MorghulisPopups
