import { ArrowUpRight } from 'lucide-react';
import { AQI_GUIDE_URL, DELHI_LIVE_URL, DELHI_SAMPLE } from '@/lib/city-data';

export function AirQualityView() {
  return (
    <section className="panel content-panel" aria-labelledby="aqi-title">
      <p className="eyebrow sample-label">Illustrative data</p>
      <h2 id="aqi-title">Seven-day AQI example</h2>
      <p>The fixed Delhi series shows how AQI can vary across seven hypothetical days. The values use the 0–500 U.S. EPA scale and represent neither measured conditions nor a forecast.</p>
      <ol className="aqi-chart" aria-label="Illustrative daily AQI values">
        {DELHI_SAMPLE.series.map((aqi, index) => (
          <li key={index}>
            <span>Day {index + 1}</span>
            <div aria-hidden="true" className="bar-track"><div style={{ width: `${aqi / 5}%` }} /></div>
            <strong>{aqi}</strong>
          </li>
        ))}
      </ol>
      <div className="resource-links">
        <a href={AQI_GUIDE_URL}>U.S. EPA AQI scale <ArrowUpRight size={15} aria-hidden="true" /></a>
        <a href={DELHI_LIVE_URL}>Live Delhi dashboard <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
