function BattleAmbient() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      <div className="ambient-grid" />
      <div className="ambient-spot ambient-spot-a" />
      <div className="ambient-spot ambient-spot-b" />
      <div className="ambient-spot ambient-spot-c" />

      <div className="sparks-layer">
        {Array.from({ length: 14 }).map((_, index) => (
          <span
            key={`spark-${index}`}
            className="spark"
            style={{
              left: `${4 + index * 7}%`,
              animationDelay: `${(index % 6) * 0.45}s`,
              animationDuration: `${4.5 + (index % 4) * 0.9}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default BattleAmbient
