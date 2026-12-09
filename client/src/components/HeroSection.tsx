import Image from 'next/image';
import Link from 'next/link';

const Arrow = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
  </svg>
);

export default function HeroSection() {
  return (
    <section
      id="home"
      className="lp-hero relative flex items-center overflow-hidden px-4 sm:px-6"
    >
      <div className="lp-hero-glow" aria-hidden />
      <div className="lp-orbits" aria-hidden>
        <span className="lp-ring r1"><i /></span>
        <span className="lp-ring r2"><i /></span>
        <span className="lp-ring r3"><i /></span>
      </div>
      <div className="lp-horizon" aria-hidden />

      <div className="lp-hero-inner">
        <div className="lp-hero-copy">
          <span className="lp-badge lp-rise">
            <i className="lp-pulse" />
            Astronomy &amp; Astrophysics Club · NIT Rourkela
          </span>

          <h1 className="lp-display lp-hero-title lp-rise" style={{ animationDelay: '120ms' }}>
            Look beyond.
            <br />
            <span className="lp-grad">Discover the universe.</span>
          </h1>

          <p className="lp-hero-description lp-rise" style={{ animationDelay: '240ms' }}>
            Exploring the mysteries of the cosmos through astronomy, astrophysics, research, and curiosity.
          </p>

          <div className="lp-hero-actions lp-rise" style={{ animationDelay: '360ms' }}>
            <Link href="/about" className="lp-btn lp-btn-primary">
              Explore AstroNITR <Arrow />
            </Link>
            <Link href="/events" className="lp-btn lp-btn-ghost">
              Discover Our Events
            </Link>
          </div>

          <p className="lp-hero-meta lp-rise" style={{ animationDelay: '480ms' }}>
            Curiosity is our navigation system
          </p>
        </div>

        <div className="lp-hero-visual lp-rise" style={{ animationDelay: '220ms' }} role="img" aria-label="The Moon photographed by AstroNITR members">
          <div className="lp-hero-orbit" aria-hidden>
            <div className="lp-hero-planet">
              <Image
                src="/showcase/moon.jpg"
                alt=""
                fill
                priority
                sizes="(max-width: 700px) 74vw, (max-width: 900px) 40vw, 510px"
              />
            </div>
            <span className="lp-orbit-satellite" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M3 12h18M7.5 7.5l9 9m0-9-9 9" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
          </div>
          <div className="lp-hero-caption">
            <strong>Observed from campus</strong>
            <span>The Moon · 384,400 km</span>
          </div>
        </div>
      </div>

      <div className="lp-cue" aria-hidden />
    </section>
  );
}
