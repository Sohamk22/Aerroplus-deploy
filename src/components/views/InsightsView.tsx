'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CAQM_URL } from '@/lib/city-data';
import { calculateTreePhysics } from '@/lib/tree-physics';

export function InsightsView() {
  const [numUnits, setNumUnits] = useState(5);
  const simulation = calculateTreePhysics({ numUnits });

  return (
    <section className="panel content-panel" aria-labelledby="insights-title">
      <h2 id="insights-title">Clean air in Delhi</h2>
      <div className="insights-grid">
        <div>
          <h3>Public response</h3>
          <p>GRAP is a framework for escalating pollution-control measures in Delhi-NCR. CAQM publishes the orders that activate or revoke stages.</p>
          <a href={CAQM_URL}>CAQM orders <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div>
          <h3>Everyday choices</h3>
          <p>Taking the Metro or bus, sharing a ride, and avoiding open burning are ways to reduce emissions at the source.</p>
        </div>
      </div>
      <div className="simulator">
        <h3>Filtration concept calculator</h3>
        <p>Explore a hypothetical outdoor filtration unit using fixed assumptions. The estimate covers air passing through the filters and does not predict outdoor AQI or real-world performance.</p>
        <label htmlFor="units">Filtration units <strong>{numUnits}</strong></label>
        <input id="units" type="range" min={1} max={20} value={numUnits} onChange={(event) => setNumUnits(Number(event.target.value))} />
        <dl>
          <div><dt>Air processed per day</dt><dd>{simulation.dailyAirVolumeM3.toLocaleString('en-IN')} m³</dd></div>
          <div><dt>PM2.5 captured per day</dt><dd>{simulation.dailyPm25RemovedKg} kg</dd></div>
        </dl>
        <small>Assumes 15,000 m³/hour per unit, 18 scheduled hours a day, 90% uptime, inlet PM2.5 of 160 µg/m³, and 85% filter efficiency.</small>
      </div>
    </section>
  );
}
