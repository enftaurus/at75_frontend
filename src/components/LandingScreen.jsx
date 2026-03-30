import PropTypes from 'prop-types'

function LandingScreen({ onStart }) {
  return (
    <section className="relative z-10 flex min-h-[78vh] w-full items-center justify-center px-4 py-14">
      <img
        src="/rcb-hero.jpeg"
        alt="RCB celebration"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-red-950/35 to-black/80" />

      <div className="relative mx-auto w-full max-w-5xl rounded-3xl border border-red-700/55 bg-black/45 p-8 text-center shadow-[0_0_110px_rgba(185,28,28,0.35)] backdrop-blur-md md:p-14">
        <p className="text-sm uppercase tracking-[0.3em] text-amber-300/90">Attendance Calculator</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-zinc-100 md:text-6xl">
          Welcome to Attendance Calculator
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-300 md:text-lg">
          Crafted by Valyrian Minds
        </p>

        <button
          onClick={onStart}
          className="group mt-10 inline-flex items-center gap-3 rounded-full border border-amber-400/60 bg-gradient-to-r from-red-700 to-red-500 px-8 py-3 font-semibold tracking-wide text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_rgba(251,191,36,0.5)]"
        >
          <span>Start</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </button>

        <div className="marquee-shell mt-10">
          <div className="marquee-track">
            <span>EE SAALA CUP NAMDE • EE SAALA CUP NAMDE • EE SAALA CUP NAMDE • </span>
            <span>EE SAALA CUP NAMDE • EE SAALA CUP NAMDE • EE SAALA CUP NAMDE • </span>
          </div>
        </div>
      </div>
    </section>
  )
}

LandingScreen.propTypes = {
  onStart: PropTypes.func.isRequired,
}

export default LandingScreen
