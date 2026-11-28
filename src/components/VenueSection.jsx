import React from "react";
import { OrnateDivider, MapPinIcon, NavigationIcon, ExternalLinkIcon } from "./common/Icons";
import { WEDDING_DATA } from "../constants/weddingData";

export function VenueSection() {
  return (
    <section className="venue-luxe-section venue-rebuilt-section py-16 md:py-24 px-5 relative overflow-hidden text-center">
      <div className="max-w-xl mx-auto relative z-10">
        <MapPinIcon className="w-7 h-7 mx-auto text-primary mb-3" />
        <p className="event-eyebrow">Where the celebrations unfold</p>
        <h2 className="font-calligraphy text-4xl md:text-5xl text-primary mb-2">The Venues</h2>
        <OrnateDivider />
        <div className="venue-pearl-track" aria-hidden="true"><span /></div>
        <div className="venue-rebuilt-list">
          {WEDDING_DATA.venues.map((venue) => (
            <article className="venue-rebuilt-card" key={venue.id}>
              <div className="venue-event-chips">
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
