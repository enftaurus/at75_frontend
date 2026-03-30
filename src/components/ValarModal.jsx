import PropTypes from 'prop-types'

function ValarModal({ open }) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 backdrop-blur-sm">
      <div className="mx-4 w-full max-w-md rounded-2xl border border-amber-400/40 bg-gradient-to-b from-zinc-950 to-black p-8 text-center shadow-[0_0_40px_rgba(251,191,36,0.25)]">
        <p className="font-display text-3xl tracking-[0.12em] text-amber-300 md:text-4xl animate-pulse">
          Valar Morghulis
        </p>
        <p className="mt-3 text-sm text-zinc-300">Every login has its price. Enter with honor.</p>
      </div>
    </div>
  )
}

ValarModal.propTypes = {
  open: PropTypes.bool.isRequired,
}

export default ValarModal
