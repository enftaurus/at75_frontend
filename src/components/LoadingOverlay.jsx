import PropTypes from 'prop-types'

function LoadingOverlay({ open, text = 'load ethedi jcb cup kottedi rcb' }) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/75 backdrop-blur-sm">
      <div className="mx-4 w-full max-w-sm rounded-2xl border border-red-500/40 bg-zinc-950/95 p-6 text-center shadow-[0_0_50px_rgba(220,38,38,0.35)]">
        <div className="mx-auto mb-4 h-12 w-12 rounded-full border-4 border-red-600/30 border-t-amber-300 animate-spin" />
        <p className="font-display text-xl text-amber-300">{text}</p>
      </div>
    </div>
  )
}

LoadingOverlay.propTypes = {
  open: PropTypes.bool.isRequired,
  text: PropTypes.string,
}

export default LoadingOverlay
