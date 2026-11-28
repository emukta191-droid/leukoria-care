/**
 * নিচ থেকে ভেসে ওঠা পাতা ও পাপড়ি — শুধুই CSS এনিমেশন (GPU-ফ্রেন্ডলি, JS খরচ নেই)।
 * সিডেড র‍্যান্ডম ব্যবহার করা হয়েছে যাতে সার্ভার ও ব্রাউজারে একই অবস্থান থাকে (hydration-safe)।
 */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export default function Particles({ count = 16, seed = 7, className = "" }) {
  const rnd = seeded(seed);
  const items = Array.from({ length: count }, (_, i) => {
    const kind = i % 3 === 0 ? "petal" : i % 3 === 1 ? "leaf" : "dot";
    return {
      kind,
      left: `${(rnd() * 100).toFixed(2)}%`,
      size: kind === "dot" ? 4 + rnd() * 6 : 10 + rnd() * 12,
      dur: `${(12 + rnd() * 14).toFixed(1)}s`,
      delay: `-${(rnd() * 20).toFixed(1)}s`,
      dx: `${Math.round(-80 + rnd() * 160)}px`,
      rot: `${Math.round(90 + rnd() * 300)}deg`,
      o: (0.35 + rnd() * 0.5).toFixed(2),
    };
  });

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-[5] overflow-hidden ${className}`}>
      {items.map((p, i) => (
        <span
          key={i}
          className="absolute top-full animate-drift will-change-transform"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            "--dur": p.dur,
            "--dx": p.dx,
            "--rot": p.rot,
            "--o": p.o,
          }}
        >
          {p.kind === "leaf" && (
            <svg viewBox="0 0 24 24" className="size-full text-leaf-500/70" fill="currentColor">
              <path d="M12 2C6 6 4 11 6 17c1 3 3 5 6 5 3 0 5-2 6-5 2-6 0-11-6-15Zm0 4v14" />
            </svg>
          )}
          {p.kind === "petal" && <span className="block size-full rounded-[60%_0_60%_0] bg-berry-300/80" />}
          {p.kind === "dot" && <span className="block size-full rounded-full bg-gold/70 blur-[1px]" />}
        </span>
      ))}
    </div>
  );
}
