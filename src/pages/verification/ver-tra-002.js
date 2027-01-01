import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import '../../css/verification.css';

const repo = 'https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework';
const revision = '0cc6ddea166249d673d99e571c60182093d337ea';

// First successful B19 XML run, sampled every 50 ms.
// Time [s], ENU Up [cm], main-engine target [N], actual thrust [N].
const samples = [
  [59.6, 0.0, 0, 3565],
  [59.65, 0.0567, 0, 3280],
  [59.7, 0.2061, 0, 3017],
  [59.75, 0.4206, 1970, 2934],
  [59.8, 0.6865, 1835, 2846],
  [59.85, 0.9896, 1699, 2754],
  [59.9, 1.3149, 1554, 2658],
  [59.95, 1.6468, 1388, 2557],
  [60.0, 1.9683, 1188, 2447],
  [60.05, 2.2612, 927, 2326],
  [60.1, 2.5045, 550, 2184],
  [60.15, 2.6729, 0, 2009],
  [60.2, 2.7398, 0, 1848],
  [60.25, 2.6806, 0, 1701],
  [60.3, 2.509, 5693, 2020],
  [60.35, 2.2597, 3481, 2137],
  [60.4, 1.948, 3086, 2213],
  [60.45, 1.5847, 2946, 2271],
  [60.5, 1.1783, 2861, 2318],
  [60.55, 0.7354, 2789, 2356],
  [60.6, 0.2613, 2705, 2384],
  [60.65, 0.0, 0, 2411],
  [60.7, 0.0, 0, 2218],
  [60.75, -0.0, 0, 2041]
];

function TouchdownTrace() {
  const [index, select] = React.useState(1);
  const [time, height, target, actual] = samples[index];
  const x = i => 60 + i * 22;
  const line = (column, bottom, scale) =>
    samples.map((row, i) => [x(i), bottom - scale * row[column]].join(',')).join(' ');
  return (
    <figure style={{maxWidth: 760, margin: '1.5rem auto'}}>
      <svg viewBox="0 0 600 310" width="100%" role="img" aria-label="Two contacts at 59.60 and 60.65 seconds. Height peaks at 2.74 cm. Actual thrust decays before a new command appears.">
        <g fill="currentColor" fontSize="16">
          <text x="60" y="18">Height (cm)</text>
          <text x="60" y="158">Thrust (N)</text>
          <text x="257" y="305">Time (s)</text>
          {[[30,3],[120,0],[170,6000],[260,0]].map(([y,value]) => (
            <g key={y}>
              <text x="53" y={y+5} textAnchor="end">{value}</text>
              <path d={'M60 '+y+' H566'} stroke="currentColor" opacity=".3"/>
            </g>
          ))}
          {[0,6,12,17,21].map(i => (
            <text key={i} x={x(i)} y="282" textAnchor="middle">{samples[i][0].toFixed(2)}</text>
          ))}
        </g>
        <g fill="none" strokeWidth="3">
          <polyline stroke="#149d94" points={line(1,120,30)}/>
          <polyline stroke="#d77922" strokeDasharray="6 4" points={line(2,260,0.015)}/>
          <polyline stroke="#518be0" points={line(3,260,0.015)}/>
          <path stroke="currentColor" strokeWidth="1.5" d={'M'+x(index)+' 24 V260'}/>
        </g>
      </svg>
      <label>Inspect sample
        <input style={{display:'block',width:'100%'}} type="range" min="0" max={samples.length-1}
          value={index} onChange={event => select(Number(event.target.value))}
          aria-valuetext={time.toFixed(2)+' seconds'}/>
      </label>
      <output aria-live="polite">{time.toFixed(2)} s · {height.toFixed(3)} cm · Target (dashed) {target} N · Actual (solid) {actual} N</output>
      <figcaption>First successful run. Lines connect exported samples. The time slider follows the 50 ms recording interval.</figcaption>
    </figure>
  );
}

export default function SurfaceVerification() {
  return (
    <Layout title="VER-TRA-002 | Lunar surface contact" description="Nine regression tests for surface contact and a separate review of four lunar landing runs.">
      <main className="verificationContainer">
        <section className="verificationHero verificationHeroCompact">
          <div className="verificationEyebrow">VER-TRA-002 · PASS</div>
          <h1>Lunar surface contact</h1>
          <p>Does a vehicle remain fixed to the rotating Moon after touchdown, and can it lift off again when support vanishes?</p>
          <div className="verificationLinks">
            <Link className="verificationButton secondary" to="/mathematics/surface-contact">Contact equations</Link>
            <a className="verificationTextLink" href={repo+'/blob/'+revision+'/tests/verification/VER-TRA/VER_TRA_002_SurfaceContact.cpp'}>Test source · 0cc6dde</a>
          </div>
        </section>
        <section className="verificationSection">
          <h2>Automated regression</h2>
          <p><strong>9 of 9 passed.</strong> The maintainer confirmed 106 of 106 tests across the local B19 suite.
            The fixture uses an equatorial landing site, 1,000 kg dry mass, 100 kg propellant,
            a 4 m/s reference speed and a structural threshold of 0.6. The standard step is 10 ms.</p>
          <table>
            <thead><tr><th>Cases</th><th>Checks</th></tr></thead>
            <tbody>
              <tr><td>Command authority (2)</td><td>Full main and both RCS commands in flight. Stationary MCI and ENU starts block commands before and after the first step, with full integrity.</td></tr>
              <tr><td>Touchdown outcomes (3)</td><td>Starts 1 m above ground at 1, 3 and 5 m/s downward produce Landed, Crashed and Destroyed. For 2,000 more steps, integrity stays fixed, ENU speed stays below 10⁻⁹ m/s and displacement below 10⁻⁷ m.</td></tr>
              <tr><td>Release (1)</td><td>With a 0.5 s engine time constant, residual thrust lifts the vehicle after shutdown without further damage on ascent.</td></tr>
              <tr><td>Attitude (1)</td><td>4,096 equal angular steps over one lunar rotation with 0.7 rad initial tilt. Orientation error below 10⁻¹⁰ rad and radius error within 10⁻⁸ m. This accelerated check isolates the constraint.</td></tr>
              <tr><td>Force and impulse (2)</td><td>Check support, tangential compensation, release at zero or negative support, impulse relative to moving ground and suppression of repeated impacts.</td></tr>
            </tbody>
          </table>
          <p>Run the nine cases from a configured test build with GoogleTest discovery enabled.</p>
          <pre><code>ctest --test-dir build-tests -R VER_TRA_002 --output-on-failure</code></pre>
        </section>
        <section className="verificationSection">
          <h2>Manual telemetry from B19</h2>
          <p>Four XML recordings from the <a href={repo+'/commit/dc4ad2e31d622e2238b1e7f0364562106d4ef9f6'}>earlier integration stage</a> contain
            7,214 snapshots. The first landing and both repeat runs, with and without restarting the
            autopilot, match exactly over 1,860 common snapshots. This demonstrates repeatability
            for one trajectory. The export does not identify autopilot enable state explicitly.</p>
          <TouchdownTrace/>
          <p>At 59.60 s the command dropped to zero while the main engine still produced 3,565 N.
            At 59.65 s the vehicle was rising with the target still zero. The first renewed nonzero
            target appeared at 59.75 s. Height reached a sampled maximum of 2.74 cm at 60.20 s.
            The second contact at 60.65 s reduced integrity from 87.01446% to 86.97231%.</p>
          <p>After final contact the three runs recorded zero ENU speed for 32.35–46.05 s.
            The fourth run reached <code>Destroyed</code> at 35.00 s and stayed bound for 24 s.
            All four ended at 4.62444 m/s inertial speed and 0.166722 g. The automated suite
            separately covers <code>Crashed</code>.</p>
          <h2>Limits of the evidence</h2>
          <p>The trace establishes that separation preceded renewed thrust commands.
            <a href={repo+'/issues/120'}> D43</a> will quantify how actuator lag and subsequent control
            affect the trajectory. The tests verify the implemented constraints. They do not validate
            real landing gear, damage thresholds or impact acceleration peaks.</p>
          <Link to="/verification">Back to verification</Link>
        </section>
      </main>
    </Layout>
  );
}
