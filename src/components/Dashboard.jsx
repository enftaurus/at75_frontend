import PropTypes from 'prop-types'
import { calculateNeededClasses, calculateSafeBunks } from '../lib/attendance'

function SubjectCard({ subject, targetPercent }) {
  const safeBunks = calculateSafeBunks(subject.present, subject.totalClasses, targetPercent)
  const neededClasses = calculateNeededClasses(subject.present, subject.totalClasses, targetPercent)

  return (
    <article className="rounded-2xl border border-zinc-700/80 bg-zinc-900/65 p-4 shadow-[0_0_30px_rgba(161,98,7,0.1)]">
      <h4 className="font-display text-xl text-zinc-100">{subject.name}</h4>
      <p className="mt-1 text-sm text-zinc-400">{subject.present} / {subject.totalClasses} classes</p>
      <p className="mt-3 text-2xl font-bold text-amber-300">{subject.percentage.toFixed(2)}%</p>
      {safeBunks > 0 ? (
        <p className="mt-3 text-sm text-emerald-300">You can bunk {safeBunks} classes safely</p>
      ) : (
        <p className="mt-3 text-sm text-red-300">
          {neededClasses > 0 ? `Attend ${neededClasses} more classes to reach ${targetPercent}%` : 'No safe bunks right now'}
        </p>
      )}
    </article>
  )
}

function Dashboard({ overallPercentage, overallPresent, overallTotalClasses, subjects, targetPercent, setTargetPercent, onReset }) {
  const overallSafeBunks = calculateSafeBunks(overallPresent, overallTotalClasses, targetPercent)
  const overallNeeded = calculateNeededClasses(overallPresent, overallTotalClasses, targetPercent)

  return (
    <section className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-amber-300">Battle Report</p>
          <h2 className="font-display text-3xl text-zinc-100 md:text-4xl">Attendance Dashboard</h2>
        </div>
        <button
          onClick={onReset}
          className="rounded-lg border border-zinc-600 px-4 py-2 text-sm text-zinc-200 transition hover:border-amber-400 hover:text-amber-300"
        >
          Analyze Another Account
        </button>
      </div>

      <div className="mt-6 rounded-3xl border border-red-600/35 bg-gradient-to-br from-red-900/35 via-black to-zinc-900 p-6 text-center shadow-[0_0_70px_rgba(185,28,28,0.25)] md:p-8">
        <p className="text-sm uppercase tracking-[0.28em] text-zinc-300">Overall Attendance</p>
        <p className="mt-3 font-display text-6xl text-amber-300 md:text-7xl">{overallPercentage.toFixed(2)}%</p>

        <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-amber-300/35 bg-black/40 p-4 text-center md:p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-amber-300">Live Overall Bunk Meter ({targetPercent}%)</p>
          {overallSafeBunks > 0 ? (
            <>
              <p className="mt-2 text-sm text-zinc-300">You can bunk these many classes</p>
              <p className="font-display text-6xl text-emerald-300 md:text-7xl">{overallSafeBunks}</p>
            </>
          ) : (
            <>
              <p className="mt-2 text-sm text-zinc-300">No bunk buffer currently</p>
              <p className="font-display text-4xl text-red-300 md:text-5xl">
                {overallNeeded > 0 ? `Attend ${overallNeeded}` : '0'}
              </p>
            </>
          )}
          <p className="mt-2 text-xs text-zinc-500">Based on overall: {overallPresent} attended out of {overallTotalClasses} classes.</p>
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-amber-300/30 bg-zinc-900/70 p-5">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold text-zinc-100">Target Attendance: <span className="text-amber-300">{targetPercent}%</span></p>
          <p className="text-xs uppercase tracking-wider text-zinc-400">Bunk Range: 75% to 90%</p>
        </div>
        <input
          type="range"
          min="75"
          max="90"
          value={targetPercent}
          onChange={(e) => setTargetPercent(Number(e.target.value))}
          className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-700 accent-amber-400"
        />
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {subjects.map((subject) => (
          <SubjectCard key={subject.name} subject={subject} targetPercent={targetPercent} />
        ))}
      </div>
    </section>
  )
}

SubjectCard.propTypes = {
  subject: PropTypes.shape({
    name: PropTypes.string.isRequired,
    percentage: PropTypes.number.isRequired,
    present: PropTypes.number.isRequired,
    totalClasses: PropTypes.number.isRequired,
  }).isRequired,
  targetPercent: PropTypes.number.isRequired,
}

Dashboard.propTypes = {
  overallPercentage: PropTypes.number.isRequired,
  overallPresent: PropTypes.number.isRequired,
  overallTotalClasses: PropTypes.number.isRequired,
  subjects: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      percentage: PropTypes.number.isRequired,
      present: PropTypes.number.isRequired,
      totalClasses: PropTypes.number.isRequired,
    }),
  ).isRequired,
  targetPercent: PropTypes.number.isRequired,
  setTargetPercent: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
}

export default Dashboard
