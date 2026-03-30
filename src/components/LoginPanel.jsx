import PropTypes from 'prop-types'

function LoginPanel({
  htNo,
  setHtNo,
  captchaImage,
  captcha,
  setCaptcha,
  password,
  setPassword,
  onGetCaptcha,
  onLogin,
  loading,
  error,
}) {
  return (
    <section className="relative z-10 mx-auto w-full max-w-2xl px-4 py-8 md:py-12">
      <div className="rounded-3xl border border-zinc-700/70 bg-zinc-950/75 p-6 shadow-[0_0_70px_rgba(127,29,29,0.35)] backdrop-blur-md md:p-8">
        <h2 className="font-display text-3xl text-zinc-100 md:text-4xl">Enter the Citadel</h2>
        <p className="mt-2 text-zinc-300">Authenticate to fetch your attendance chronicles.</p>

        <div className="mt-6 grid gap-4">
          <label className="grid gap-2">
            <span className="text-sm uppercase tracking-wider text-amber-300">Hall Ticket Number</span>
            <input
              value={htNo}
              onChange={(e) => setHtNo(e.target.value.toUpperCase())}
              placeholder="e.g. 1602-24-XXX-XXX"
              className="rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-3 text-zinc-100 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
            />
          </label>

          <button
            onClick={onGetCaptcha}
            disabled={!htNo || loading}
            className="rounded-xl border border-red-400/50 bg-gradient-to-r from-red-700 to-red-600 px-5 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Get Captcha
          </button>
        </div>

        {captchaImage ? (
          <div className="mt-7 space-y-4 rounded-2xl border border-amber-400/25 bg-zinc-900/65 p-4 md:p-5">
            <div className="overflow-hidden rounded-lg border border-zinc-700 bg-black p-2">
              <img
                src={`data:image/png;base64,${captchaImage}`}
                alt="Captcha"
                className="mx-auto h-20 w-auto object-contain"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-sm uppercase tracking-wider text-amber-300">Captcha</span>
                <input
                  value={captcha}
                  onChange={(e) => setCaptcha(e.target.value)}
                  className="rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none transition focus:border-amber-400"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm uppercase tracking-wider text-amber-300">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 outline-none transition focus:border-amber-400"
                />
              </label>
            </div>

            <button
              onClick={onLogin}
              disabled={!captcha || !password || loading}
              className="w-full rounded-xl border border-amber-400/50 bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-3 font-semibold text-black transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Login & Analyze
            </button>
          </div>
        ) : null}

        {error ? (
          <p className="mt-5 rounded-lg border border-red-400/35 bg-red-950/40 p-3 text-sm text-red-200">{error}</p>
        ) : null}
      </div>
    </section>
  )
}

LoginPanel.propTypes = {
  htNo: PropTypes.string.isRequired,
  setHtNo: PropTypes.func.isRequired,
  captchaImage: PropTypes.string.isRequired,
  captcha: PropTypes.string.isRequired,
  setCaptcha: PropTypes.func.isRequired,
  password: PropTypes.string.isRequired,
  setPassword: PropTypes.func.isRequired,
  onGetCaptcha: PropTypes.func.isRequired,
  onLogin: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string.isRequired,
}

export default LoginPanel
