import React from "react";
import { HeartIcon } from "./common/Icons";

export function WelcomeSection() {
  return (
    <section className="welcome-luxe-section family-story-section family-invitation-section relative px-5 py-16 md:py-24 overflow-hidden text-center">
      <div className="family-story-glow family-story-glow-left" aria-hidden="true" />
      <div className="family-story-glow family-story-glow-right" aria-hidden="true" />
      <div className="family-story-card family-invitation-card max-w-2xl mx-auto relative z-10">
        <p className="family-story-kicker">A celebration of love & togetherness</p>
        <div className="family-story-flourish"><span /> <HeartIcon size={18} /> <span /></div>
        <p className="invitation-parent-line">Mrs. Reema Chhabra &amp; Mr. Nishan Chhabra</p>
        <p className="invitation-copy">cordially invite you to celebrate the wedding ceremony of their beloved daughter</p>
        <h2 className="invitation-name">Mokshita</h2>
        <p className="invitation-with">with</p>
        <h2 className="invitation-name">Jatin</h2>
        <p className="invitation-son-of">Son of</p>
        <p className="invitation-parent-line">Mrs. Suman Kapoor &amp; Mr. Mahinder Kapoor</p>
        <div className="family-story-bottom"><span /> <HeartIcon size={14} /> <span /></div>
        <p className="invitation-closing">Your gracious presence and blessings will make this joyous occasion even more special.</p>
      </div>
    </section>
  );
}
