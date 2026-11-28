import React from "react";
import { HeartIcon } from "./common/Icons";

export function WelcomeSection() {
  return (
    <section className="welcome-luxe-section family-story-section relative px-5 py-16 md:py-24 overflow-hidden text-center">
      <div className="family-story-glow family-story-glow-left" aria-hidden="true" />
      <div className="family-story-glow family-story-glow-right" aria-hidden="true" />
      <div className="family-story-card max-w-2xl mx-auto relative z-10">
        <p className="family-story-kicker">Two families · One beautiful beginning</p>
        <div className="family-story-flourish"><span /> <HeartIcon size={18} /> <span /></div>
        <p className="family-story-intro">With the love and blessings of our families</p>
        <div className="family-story-couple">
          <h2>Mokshita</h2>
          <span>&amp;</span>
          <h2>Jatin</h2>
        </div>
        <div className="family-story-rule"><span>THE FAMILIES</span></div>
        <div className="family-story-columns">
          <div className="family-story-side">
            <p className="family-story-role">The Bride</p>
            <p className="family-story-parent">Mr. Nishan Chhabra</p>
            <p className="family-story-parent">Mrs. Reema Chhabra</p>
          </div>
          <div className="family-story-divider" aria-hidden="true"><span>✦</span></div>
          <div className="family-story-side">
            <p className="family-story-role">The Groom</p>
            <p className="family-story-parent">Mr. Mahinder Kapoor</p>
            <p className="family-story-parent">Mrs. Suman Kapoor</p>
          </div>
        </div>
        <div className="family-story-bottom"><span /> <HeartIcon size={14} /> <span /></div>
        <p className="family-story-closing">Request the pleasure of your company<br />as we celebrate their new journey together</p>
      </div>
    </section>
  );
}
