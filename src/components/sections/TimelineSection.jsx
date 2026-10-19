import React from 'react';

export default function TimelineSection() {
  return (
    <section className="timeline-section-wrapper select-none">
      {/* Event 1: Haldi & Mehendi (Left aligned) */}
      <div id="timeline-item-1430" className="timeline-item-left">
        <div className="timeline-time-str">
          11:00 AM
        </div>
        <div className="timeline-title-str">
          Haldi & Mehendi
        </div>
        <p className="timeline-desc-str">
          Turmeric blessings, vibrant folk music, and fragrant henna celebrations with family and friends.
        </p>
      </div>

      {/* Event 2: Baraat & Varmala (Right aligned) */}
      <div id="timeline-item-1500" className="timeline-item-right">
        <div className="timeline-time-str">
          04:30 PM
        </div>
        <div className="timeline-title-str">
          Baraat & Varmala
        </div>
        <p className="timeline-desc-str">
          The groom's royal procession with dhol beats, followed by the exchange of sacred floral garlands.
        </p>
      </div>

      {/* Event 3: Saat Phere & Dinner (Left aligned) */}
      <div id="timeline-item-1700" className="timeline-item-left">
        <div className="timeline-time-str">
          07:00 PM
        </div>
        <div className="timeline-title-str">
          Saat Phere & Dinner
        </div>
        <p className="timeline-desc-str">
          Seven sacred vows around the holy fire, followed by a royal feast and dancing under the stars.
        </p>
      </div>
    </section>
  );
}
