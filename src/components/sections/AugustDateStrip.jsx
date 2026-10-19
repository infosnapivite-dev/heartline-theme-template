import React from 'react';

export default function AugustDateStrip() {
  return (
    <section className="date-strip-section select-none">
      {/* Header */}
      <h2 className="date-strip-header">
        save our date
      </h2>

      {/* 3 Boxes: 8 DEC 2026 */}
      <div className="date-boxes-row">
        {/* Box 1: Day 8 (Wedding Day) */}
        <div
          id="august-date-8"
          className="date-box-card date-box-highlight"
          style={{ position: 'relative', zIndex: 35, backgroundColor: '#FAF7F5' }}
        >
          <span className="date-box-day-lbl date-box-day-highlight">DATE</span>
          <span className="date-box-num-val date-box-num-highlight">8</span>
          <span className="date-box-dot" />
        </div>

        {/* Box 2: Month DEC */}
        <div className="date-box-card">
          <span className="date-box-day-lbl">MONTH</span>
          <span className="date-box-num-val" style={{ fontSize: '18px', fontWeight: 500, letterSpacing: '0.04em' }}>DEC</span>
        </div>

        {/* Box 3: Year 2026 */}
        <div className="date-box-card">
          <span className="date-box-day-lbl">YEAR</span>
          <span className="date-box-num-val" style={{ fontSize: '17px', fontWeight: 500 }}>2026</span>
        </div>
      </div>
    </section>
  );
}
