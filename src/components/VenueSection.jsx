import React, { useEffect, useRef, useState } from "react";
import { OrnateDivider, MapPinIcon, NavigationIcon, ExternalLinkIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function VenueSection() {
  const sectionRef = useRef(null);
  const [journeyProgress, setJourneyProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const frame = section.closest(".mobile-phone-frame");
    const scrollTarget = frame && window.matchMedia("(min-width: 768px)").matches ? frame : window;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();
        const viewportTop = scrollTarget === frame ? frame.getBoundingClientRect().top : 0;
        const viewportHeight = scrollTarget === frame ? frame.clientHeight : window.innerHeight;
        // Pearl travels from the first venue to the last as this section scrolls past.
        const start = viewportTop + viewportHeight * 0.78;
        const end = viewportTop + viewportHeight * 0.28;
        const distance = Math.max(rect.height + viewportHeight * 0.5, 1);
        const progress = (start - rect.top) / distance;
        setJourneyProgress(Math.max(0, Math.min(1, progress)));
      });
    };
    scrollTarget.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(raf);
      scrollTarget.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={sectionRef} className="venue-luxe-section venue-rebuilt-section py-16 md:py-24 px-5 relative overflow-hidden text-center" style={{ "--journey-progress": `${journeyProgress * 100}%` }}>
      <div className="max-w-xl mx-auto relative z-10">
        <MapPinIcon className="w-7 h-7 mx-auto text-primary mb-3" />
        <p className="event-eyebrow">Where the celebrations unfold</p>
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2">The Venues</h2>
        <OrnateDivider />
        <div className="venue-journey venue-rebuilt-list">
          <div className="venue-journey-track" aria-hidden="true"><span /></div>
          {WEDDING_DATA.venues.map((venue) => (
            <article className="venue-rebuilt-card" key={venue.id}>
              <div className="venue-event-chips" aria-label={`Events: ${venue.events.join(", ")}`}>
                {venue.events.map((event) => <span key={event}>{event}</span>)}
              </div>
              <h3>{venue.name}</h3>
              <p>{venue.address}</p>
              {venue.maps && <a href={venue.maps} target="_blank" rel="noreferrer"><NavigationIcon className="w-4 h-4" /> View on map <ExternalLinkIcon className="w-3.5 h-3.5" /></a>}
              {!venue.maps && <span className="venue-coming-soon">Location details coming soon</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
