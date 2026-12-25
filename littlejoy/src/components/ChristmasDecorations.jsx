
const snowflakes = Array.from({ length: 35 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 12) * -1.7}s`,
  duration: `${9 + (index % 8)}s`,
  size: `${8 + (index % 5) * 3}px`,
  opacity: 0.35 + (index % 5) * 0.12,
}));

function ChristmasDecorations() {
  return (
    <div className="christmas-decorations" aria-hidden="true">
      <div className="snowfall">
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="snowflake"
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              fontSize: flake.size,
              opacity: flake.opacity,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="christmas-garland">
        <span className="garland-star star-one">✦</span>
        <span className="garland-star star-two">✧</span>
        <span className="garland-star star-three">✦</span>

        <span className="christmas-bauble bauble-one" />
        <span className="christmas-bauble bauble-two" />
        <span className="christmas-bauble bauble-three" />
        <span className="christmas-bauble bauble-four" />
      </div>

      <div className="christmas-corner-decoration decoration-left">
        ✧
      </div>

      <div className="christmas-corner-decoration decoration-right">
        ✦
      </div>
    </div>
  );
}

export default ChristmasDecorations;