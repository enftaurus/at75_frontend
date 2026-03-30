import PropTypes from 'prop-types'

function TributeEntry({ onEnter }) {
  return (
    <section className="relative z-20 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center gap-6 px-4 py-6 md:gap-8 md:px-6 md:py-10">
      <p className="font-display text-2xl text-amber-300 md:text-4xl">Tribute to RCB</p>

      <div className="w-full overflow-hidden rounded-2xl border border-red-700/45 bg-black md:rounded-3xl">
        <img
          src="/rcb-hero.jpeg"
          alt="Tribute to RCB"
          className="block h-[44vh] w-full object-cover object-center sm:h-[52vh] md:h-[62vh]"
        />
      </div>

      <button
        onClick={onEnter}
        className="rounded-full border border-amber-400/70 bg-gradient-to-r from-red-700 to-red-500 px-8 py-3 text-base font-semibold tracking-[0.18em] text-white transition hover:scale-105 hover:brightness-110 md:text-lg"
      >
        Enter
      </button>
    </section>
  )
}

TributeEntry.propTypes = {
  onEnter: PropTypes.func.isRequired,
}

export default TributeEntry
