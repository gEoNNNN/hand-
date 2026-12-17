const PHRASES = [
  "Tradiția nu se demodă",
  "Poartă-ți rădăcinile",
  "Fir cu fir, poveste cu poveste",
  "Cusut cu drag în Moldova",
];

function MarqueeGroup() {
  return (
    <div className="marqueeGroup">
      {[...PHRASES, ...PHRASES, ...PHRASES, ...PHRASES].map((phrase, index) => (
        <span className="marqueeItem" key={`${phrase}-${index}`}>
          <span>{phrase}</span>
          <svg
            className="marqueeStar"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M12 2 14.6 9.4 22 12 14.6 14.6 12 22 9.4 14.6 2 12 9.4 9.4Z"
              fill="currentColor"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      className="marquee"
      aria-label="Tradiția nu se demodă. Poartă-ți rădăcinile. Fir cu fir, poveste cu poveste. Cusut cu drag în Moldova."
    >
      <div className="marqueeTrack" aria-hidden="true">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </section>
  );
}
