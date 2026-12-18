export default function StatCard({label,value,meta,icon:Icon,tone='blue'}) {
  const handlePointerMove = event => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 9}deg`);
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
  };
  const resetTilt = event => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };
  return (
    <div className="stat-card tilt-card" onPointerMove={handlePointerMove} onPointerLeave={resetTilt}>
      <div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={18}/></span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-meta">{meta}</div>
    </div>
  );
}
