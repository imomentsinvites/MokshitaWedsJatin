import React from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function WelcomeSection() {
  return (
    <section className="welcome-luxe-section relative px-6 py-20 md:py-24 overflow-hidden text-center">
      <div className="welcome-glow welcome-glow-one" aria-hidden="true" />
      <div className="welcome-glow welcome-glow-two" aria-hidden="true" />
      <div className="welcome-frame max-w-2xl mx-auto relative z-10 welcome-entered">
        <div className="welcome-topline">A celebration of love · January 2027</div>
        <div className="luxe-ornament"><span /> <HeartIcon size={17} /> <span /></div>
        <p className="welcome-blessing">Together with their families</p>
        <p className="welcome-invite">joyfully invite you to celebrate the wedding festivities of</p>
        <h2 className="welcome-couple">Mokshita Chhabra</h2>
        <p className="welcome-parent-line">D/o Nishan Chhabra &amp; Reema Chhabra</p>
        <div className="welcome-with"><span /> with <span /></div>
        <h2 className="welcome-couple">Jatin Kapoor</h2>
        <p className="welcome-parent-line">S/o Mahinder Kapoor &amp; Suman Kapoor</p>
        <div className="luxe-ornament welcome-bottom-ornament"><span /> <HeartIcon size={14} /> <span /></div>
        <p className="welcome-closing">Your presence will make our celebrations even more special</p>
      </div>
    </section>
  );
}
