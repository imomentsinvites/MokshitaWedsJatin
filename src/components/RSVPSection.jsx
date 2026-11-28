import React from "react";
import { HeartIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function RSVPSection() {
  return (
    <section className="family-section py-16 md:py-20 px-6 relative overflow-hidden text-center">
      <div className="max-w-md mx-auto relative z-10">
        <HeartIcon className="w-7 h-7 mx-auto text-primary mb-3" />
        <p className="event-eyebrow">We would be delighted to have you with us</p>
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2">Kindly RSVP</h2>
        <p className="rsvp-intro">For your response, please connect with</p>
        <div className="rsvp-contact-card">
          <span className="rsvp-contact-label">RSVP</span>
          <strong>{WEDDING_DATA.rsvpName}</strong>
        </div>
      </div>
    </section>
  );
}
