import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import '../../css/verification.css';

const revision = '91d91e10a2acaaaffdf980e03bcacf998254989f';
const source = 'https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/blob/' + revision + '/tests/verification/VER-NUM/';
// Final measured position deficit [m], velocity deficit [m/s] and phase lag [deg].
const runs = [
  [0.2, 4.99966666668, 0.00999999999999, 0.190974473372],
  [0.1, 2.49991666666, 0.00499999999998, 0.0477457667427],
  [0.05, 1.24997916662, 0.0025, 0.0119365759692],
  [0.025, 0.624994791669, 0.00125, 0.00298415238429],
];

function RefinementPlot() {
  const x = i => 72 + 132*i;
  const y = (i,k) => 32 + 32*Math.log2(runs[0][k]/runs[i][k]);
  return (
    <figure style={{maxWidth: 700, margin: '2rem 0'}}>
      <svg viewBox="0 0 568 282" role="img" aria-label="Relative error versus timestep. Position error falls to one eighth and phase lag to one sixty-fourth of their initial values." style={{width:'100%', color:'var(--ifm-font-color-base)'}}>
        {[0,1,2,3,4,5,6].map(j => (
          <g key={j} transform={'translate(0,' + (32+32*j) + ')'}>
            <line x1="72" x2="468" stroke="currentColor" opacity=".18"/>
            <text x="58" y="5" textAnchor="end" fill="currentColor">{j ? '1/' + 2**j : '1'}</text>
          </g>
        ))}
        {[1,3].map(k => (
          <g key={k} fill={k===1 ? '#3284dc' : '#d97706'}>
            <polyline fill="none" stroke={k===1 ? '#3284dc' : '#d97706'} strokeWidth="3"
              strokeDasharray={k===1 ? undefined : '8 4'}
              points={runs.map((_,i) => x(i)+','+y(i,k)).join(' ')}/>
            {runs.map((_,i) => <circle key={i} cx={x(i)} cy={y(i,k)} r="5"/>)}
            <text x="478" y={y(3,k)+5} fontWeight="bold">{k===1 ? 'Position' : 'Phase'}</text>
          </g>
        ))}
        {runs.map(([h],i) => <text key={h} x={x(i)} y="250" textAnchor="middle" fill="currentColor">{h}</text>)}
        <text x="270" y="277" textAnchor="middle" fill="currentColor">Timestep (s)</text>
      </svg>
      <figcaption>Each series is divided by its own error at 0.2 s. Each horizontal grid interval represents a factor of two in error. The solid line tracks position and the dashed line tracks phase.</figcaption>
    </figure>
  );
}

export default function VerNum001() {
  return (
    <Layout title="VER-NUM-001 | Numerical Stability and Convergence"
      description="Measured timestep sensitivity and long-duration drift of the SDF Light Euler integrator over 1,000 seconds.">
      <main className="verificationContainer">
        <section className="verificationHero verificationHeroCompact">
          <div className="verificationEyebrow">VER-NUM-001 · T10 · 8/8 PASS</div>
          <h1>Numerical Stability and Convergence</h1>
          <p>Over 1,000 s, halving the timestep reduced position error by a factor of two under linearly increasing acceleration. For a constant body rate, the attitude phase lag fell by a factor of four.</p>
          <div className="verificationLinks">
            <Link className="verificationButton" to="/verification">Verification overview</Link>
            <a className="verificationTextLink" href={source+'VER_NUM_001.md'}>Test specification</a>
            <a className="verificationTextLink" href={source+'VER_NUM_001_NumericalStability.cpp'}>GoogleTest source</a>
          </div>
        </section>
        <section className="verificationSection verificationCallout">
          <h2>Choosing a timestep</h2>
          <p>For illustrative limits of 1 m position error in TC03 and 0.01° phase lag in TC06, only <strong>0.025 s</strong> met both limits among the four tested steps. At 0.05 s the errors reached 1.250 m and 0.01194°. These budgets illustrate an accuracy trade-off and are separate from the test pass criteria.</p>
          <p>The cases prescribe acceleration and angular velocity independently. Coupled orbital dynamics, external torques and controller timing require their own convergence studies.</p>
        </section>
        <section className="verificationSection">
          <h2>Measured convergence</h2>
          <p>Each run starts from fresh state and covers the same duration in 5,000 to 40,000 double-precision steps. The table gives final analytical values minus propagated values. Observed order p compares each row with the preceding coarser step.</p>
          <BlockMath math={String.raw`p=\log_2\left(E(2h)/E(h)\right)`}/>
          <div style={{overflowX:'auto'}}>
            <table>
              <thead><tr><th>Step (s)</th><th>Position (m)</th><th>Velocity (m/s)</th><th>Phase (°)</th><th>p position</th><th>p phase</th></tr></thead>
              <tbody>{runs.map(([h,r,v,a],i) => (
                <tr key={h}><td>{h}</td><td>{r.toFixed(7)}</td><td>{v.toFixed(5)}</td><td>{a.toFixed(8)}</td>
                  <td>{i ? Math.log2(runs[i-1][1]/r).toFixed(6) : '—'}</td>
                  <td>{i ? Math.log2(runs[i-1][3]/a).toFixed(6) : '—'}</td></tr>
              ))}</tbody>
            </table>
          </div>
          <RefinementPlot/>
          <h3>TC03 · Translation under constant jerk</h3>
          <p>Starting from rest at the origin, the integrator samples acceleration at the beginning of each step. For a ramp aₓ(t) = jt with j = 0.0001 m/s³, this underestimates acceleration throughout the step. At time T the predicted deficits are</p>
          <BlockMath math={String.raw`D_x=j\left(\frac{T^2h}{4}-\frac{Th^2}{12}\right),\quad D_v=\frac{jTh}{2}`}/>
          <p>Both measured orders were within 1 ± 0.01. The deficits matched the predictions within 10⁻⁶ m and 10⁻⁹ m/s. Transverse components remained zero.</p>
          <h3>TC04–TC06 · Constant principal-axis rotation</h3>
          <p>Starting at identity, the body rotates about z at 0.1 rad/s. Normalizing the Euler update preserves quaternion length while each step advances slightly less than the exact angle. Summing signed increments retains complete revolutions. The predicted lag in radians is</p>
          <BlockMath math={String.raw`D_\varphi=\omega T-2\frac{T}{h}\arctan(\omega h/2)`}/>
          <p>All lags agreed within 10⁻⁹ rad. Phase order was within 2 ± 0.01 for this constant-rate case. This result does not imply second-order accuracy for general Euler propagation.</p>
        </section>
        <section className="verificationSection">
          <h2>Drift and repeatability</h2>
          <p>TC01 and TC02 have exact updates in real arithmetic. More steps can accumulate more rounding error. The limits below apply to the worst sample across all four runs.</p>
          <div style={{overflowX:'auto'}}>
            <table>
              <thead><tr><th>Case</th><th>Maximum observed error</th><th>Acceptance limit</th></tr></thead>
              <tbody>
                <tr><td>TC01 · Free motion</td><td>1.212 × 10⁻⁹ m, unchanged velocity</td><td>10⁻⁸ m, unchanged velocity</td></tr>
                <tr><td>TC02 · Constant acceleration</td><td>2.642 × 10⁻⁸ m and 5.597 × 10⁻¹¹ m/s</td><td>10⁻⁶ m and 10⁻⁹ m/s</td></tr>
                <tr><td>TC04 · Attitude</td><td>0.19097447° at 0.2 s</td><td>Below 0.2°</td></tr>
                <tr><td>TC05 · Quaternion norm</td><td>3.331 × 10⁻¹⁶ at step 20,902 of 40,000</td><td>10⁻¹²</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>TC07</strong> reproduced every state component bit for bit in paired runs within the same process. <strong>TC08</strong> detected no non-finite states or monitored errors in either run of each scenario. Cross-platform bitwise equality was outside scope.</p>
        </section>
        <section className="verificationSection">
          <h2>Reproduction</h2>
          <p>Measurements use the production EulerIntegrator at revision <code>91d91e1</code> with GCC 14.2, C++20 and GoogleTest 1.17.0. Direct builds at -O0 and -O2 passed all eight cases and printed identical metrics. The maintainer independently confirmed a 100% pass rate in the local CTest run.</p>
          <pre><code>{'cmake -S . -B build-tests -DBUILD_FRONTEND=OFF -DBUILD_TESTING=ON\ncmake --build build-tests --target verification_tests\nctest --test-dir build-tests -R VER_NUM_001_NumericalStability -V'}</code></pre>
        </section>
      </main>
    </Layout>
  );
}
