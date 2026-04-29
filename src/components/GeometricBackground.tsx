export function GeometricBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #41e59a 1px, transparent 1px), linear-gradient(to bottom, #41e59a 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          animation: "grid-drift 24s linear infinite",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 0%, rgba(65, 229, 154, 0.18), transparent 60%), radial-gradient(ellipse 40% 40% at 80% 100%, rgba(70, 255, 201, 0.12), transparent 60%)",
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full opacity-[0.25]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#41e59a" strokeWidth="0.6" fill="none">
          <line x1="120" y1="180" x2="380" y2="320" />
          <line x1="380" y1="320" x2="640" y2="220" />
          <line x1="640" y1="220" x2="900" y2="380" />
          <line x1="900" y1="380" x2="1080" y2="180" />
          <line x1="380" y1="320" x2="320" y2="600" />
          <line x1="640" y1="220" x2="700" y2="540" />
          <line x1="900" y1="380" x2="820" y2="640" />
          <line x1="320" y1="600" x2="700" y2="540" />
          <line x1="700" y1="540" x2="820" y2="640" />
        </g>
        <g fill="#41e59a">
          {[
            [120, 180],
            [380, 320],
            [640, 220],
            [900, 380],
            [1080, 180],
            [320, 600],
            [700, 540],
            [820, 640],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="3"
              style={{
                animation: `pulse-glow ${
                  3 + ((cx + cy) % 4)
                }s ease-in-out infinite`,
              }}
            />
          ))}
        </g>
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(1, 17, 32, 0.4) 0%, rgba(1, 17, 32, 0.85) 50%, rgba(1, 17, 32, 1) 100%)",
        }}
      />
    </div>
  );
}
