export function calculateSafeBunks(attended, total, targetPercent) {
  if (!Number.isFinite(attended) || !Number.isFinite(total) || total <= 0 || targetPercent <= 0) {
    return 0
  }

  const ratio = targetPercent / 100
  const maxBunks = Math.floor(attended / ratio - total)
  return Math.max(0, maxBunks)
}

export function calculateNeededClasses(attended, total, targetPercent) {
  if (!Number.isFinite(attended) || !Number.isFinite(total) || total <= 0 || targetPercent <= 0) {
    return 0
  }

  const ratio = targetPercent / 100
  if (attended / total >= ratio) {
    return 0
  }

  const needed = Math.ceil((ratio * total - attended) / (1 - ratio))
  return Math.max(0, needed)
}
