import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import '../css/verification.css';

export default function VerificationOverview() {
  return (
    <Layout
      title="Verification | Spaceflight Dynamics Framework"
      description="Verification strategy, analytical reference cases, and reproducible evidence for the Spaceflight Dynamics Framework">

      <main className="verificationContainer">

        <section className="verificationHero">
          <div className="verificationEyebrow">Engineering evidence</div>
          <h1>Verification</h1>
          <p>
            SDF verification connects mathematical models to their software implementation.
            Reproducible reference cases assess whether the simulation reproduces expected
            behavior within declared tolerances for the tested configurations. This evidence
            provides a technical foundation for scientific investigations.
          </p>
        </section>

        <section className="verificationSection">
          <h2>Verification in Scientific Research</h2>
          <p>
            Scientific findings depend on the suitability of the physical model and the
            accuracy of its numerical implementation. Verification cases establish evidence
            for specific conditions; they do not guarantee accuracy for every scenario,
            timestep or propagation duration. Research investigations must therefore justify
            their own numerical settings and assess errors relevant to their questions.
          </p>
          <p>
            The planned <Link to="/research/questions/sr01">SR01 investigation</Link> illustrates
            this relationship: T24 is intended to establish a circular lunar orbit baseline,
            while SR01 will analyze numerical conservation and accuracy to inform future
            integration methods. No research results are inferred from the existing release tests.
          </p>
          <Link className="verificationTextLink" to="/research/reports">Scientific Report Library →</Link>
        </section>

        <section className="verificationSection">
          <h2>From Model to Evidence</h2>
          <div className="verificationFlow">
            <div className="verificationFlowStep">
              <span>01</span>
              <strong>Mathematical Model</strong>
              <p>Define equations, assumptions, frames, and physical conventions.</p>
            </div>
            <div className="verificationFlowArrow">→</div>
            <div className="verificationFlowStep">
              <span>02</span>
              <strong>Software Implementation</strong>
              <p>Map the model into deterministic simulation components.</p>
            </div>
            <div className="verificationFlowArrow">→</div>
            <div className="verificationFlowStep">
              <span>03</span>
              <strong>Reference Case</strong>
              <p>Define an independent analytical or otherwise trusted solution.</p>
            </div>
            <div className="verificationFlowArrow">→</div>
            <div className="verificationFlowStep">
              <span>04</span>
              <strong>Automated Verification</strong>
              <p>Compare SDF output against the reference within explicit tolerances.</p>
            </div>
          </div>
        </section>

        <section className="verificationSection">
          <h2>SDF Light Verification Progress</h2>
          <p>
            Release verification progress is tracked against the planned T03–T15 verification
            workstream. Eleven of thirteen tasks are technically complete. All eight T10 numerical verification cases passed.
          </p>

          <div className="verificationProgress" aria-label="SDF Light verification progress: 85 percent">
            <div className="verificationProgressHeader">
              <strong>11 / 13 tasks complete</strong>
              <span>85%</span>
            </div>
            <div className="verificationProgressTrack">
              <div className="verificationProgressFill" style={{width: '84.6%'}} />
            </div>
            <div className="verificationProgressFooter">
              <span>Completed: T03, T04, T05, T06, T07, T08, T09, T10, T13, T14, T15</span>
              <span>Remaining: T11, T12</span>
            </div>
          </div>
        </section>

        <section className="verificationSection">
          <h2>Dynamics</h2>

          <div className="verificationGrid">
            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-TRA-001</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Free Translational Motion</h3>
              <p>
                Verifies uniform rectilinear motion under zero acceleration against the
                closed-form analytical solution for position and velocity.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>Translational dynamics</dd></div>
                <div><dt>Reference</dt><dd>Analytical</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-tra-001">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/physics">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-TRA-003</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Lunar Surface Contact</h3>
              <p>Nine B19 cases cover impact, rotating surface support, propulsion authority and release under residual thrust.</p>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-tra-003">View tests and telemetry</Link>
                <Link className="verificationTextLink" to="/mathematics/surface-contact">Open mathematical model</Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-ROT-001</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Constant Principal-Axis Torque</h3>
              <p>
                Verifies rigid-body angular acceleration, angular velocity, and quaternion
                attitude propagation under a constant torque about a principal body axis.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>Rotational dynamics</dd></div>
                <div><dt>Reference</dt><dd>Analytical</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-rot-001">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/rotationalDynamics">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-ROT-002</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Torque-Free Gyroscopic Rotation</h3>
              <p>
                Verifies nonlinear multi-axis gyroscopic coupling, angular velocity evolution,
                rotational energy and angular momentum conservation, quaternion normalization,
                and first-order timestep convergence for an asymmetric rigid body.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>Rotational dynamics</dd></div>
                <div><dt>Reference</dt><dd>Analytical + independent DOP853 + invariants</dd></div>
                <div><dt>Execution</dt><dd>6 automated tests / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-rot-002">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/rotationalDynamics">
                  Open mathematical model
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="verificationSection">
          <h2>Reference Frames and Coordinate Transformations</h2>

          <div className="verificationGrid">
            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-FRM-001</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Landing-Site Frame & Free-Fall Pipeline</h3>
              <p>
                End-to-end verification of configuration parsing, authoritative MCI
                initialization, one-step free fall, landing-site-relative state, and backend
                telemetry consistency.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>Frame pipeline integration</dd></div>
                <div><dt>Reference</dt><dd>Analytical + consistency</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-frm-001">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/coordinateTransformation">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-FRM-002</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>MCMF ↔ Moon Surface Coordinates</h3>
              <p>
                Verifies reference geometry, longitude wraparound, near-pole numerical
                behavior, and bidirectional MCMF/MSC roundtrip consistency.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>MCMF / MSC</dd></div>
                <div><dt>Reference</dt><dd>Analytical geometry</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-frm-002">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/coordinateTransformation">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-FRM-003</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>ENU Basis and Local Transformations</h3>
              <p>
                Verifies ENU basis construction at representative surface locations,
                near-pole fallback behavior, local position/velocity transforms, and
                bidirectional roundtrips.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>ENU local frame</dd></div>
                <div><dt>Reference</dt><dd>Analytical basis construction</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-frm-003">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/coordinateTransformation">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-FRM-004</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>MCI ↔ MCMF Lunar Rotation</h3>
              <p>
                Verifies time-zero, principal-axis and arbitrary-angle transformations,
                velocity transport terms, physical positive lunar rotation, and roundtrip
                consistency between inertial and Moon-fixed frames.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>MCI / MCMF</dd></div>
                <div><dt>Reference</dt><dd>Analytical rotation</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-frm-004">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/coordinateTransformation">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-FRM-005</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>SBF ↔ MCI Attitude Transformation</h3>
              <p>
                Verifies quaternion conventions, principal-axis rotations, arbitrary
                normalized attitudes, quaternion sign equivalence, state transformation,
                inverse mapping, and roundtrip consistency.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>SBF / MCI</dd></div>
                <div><dt>Reference</dt><dd>Analytical quaternion rotation</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-frm-005">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/coordinateTransformation">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-FRM-006</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>LVLH Construction and Projection</h3>
              <p>
                Verifies LVLH frame construction for representative orbital states,
                degenerate radial and pole-aligned fallback cases, local projection, inverse
                mapping, and roundtrip behavior.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>LVLH frame</dd></div>
                <div><dt>Reference</dt><dd>Analytical basis construction</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-frm-006">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/coordinateTransformation">
                  Open mathematical model
                </Link>
              </div>
            </article>

            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-FRM-007</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Frame Robustness and Chained Roundtrips</h3>
              <p>
                Verifies repeated and chained frame transformations, 1000-cycle MCI/MCMF
                roundtrips, high-altitude and near-surface states, near-pole behavior,
                longitude wraparound, and finite representative outputs.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>Frame robustness</dd></div>
                <div><dt>Reference</dt><dd>Roundtrip + invariants</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-frm-007">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/coordinateTransformation">
                  Open mathematical model
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="verificationSection">
          <h2>Propulsion</h2>

          <div className="verificationGrid">
            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-PROP-001</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Propulsion Force and Torque Generation</h3>
              <p>
                Verifies main-engine thrust buildup and direction, single-thruster force and
                torque generation, force and torque aggregation, pure-force and pure-torque
                RCS configurations, combined commands, and ±X/±Y/±Z body-axis sign
                conventions.
              </p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>Main engine + RCS</dd></div>
                <div><dt>Reference</dt><dd>Analytical first-order response and τ = r × F</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-prop-001">
                  View verification case
                </Link>
                <Link className="verificationTextLink" to="/mathematics/thrust">
                  Open thrust model
                </Link>
                <Link className="verificationTextLink" to="/mathematics/RCSBasicModel">
                  Open RCS actuator model
                </Link>
                <Link className="verificationTextLink" to="/mathematics/RCSControlAllocation">
                  Open RCS allocation model
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="verificationSection">
          <h2>Numerical Integration</h2>

          <div className="verificationGrid">
            <article className="verificationCard verificationCardPass">
              <div className="verificationCardHeader">
                <span className="verificationId">VER-NUM-001</span>
                <span className="verificationStatus">PASS</span>
              </div>
              <h3>Numerical Stability and Convergence</h3>
              <p>Eight tests measure drift, phase error and repeatability over 1,000 seconds.
                Halving the timestep halves the position error under a ramp acceleration
                and quarters the phase lag at constant angular velocity.</p>
              <dl className="verificationMeta">
                <div><dt>Domain</dt><dd>Numerical integration</dd></div>
                <div><dt>Reference</dt><dd>Closed-form solutions</dd></div>
                <div><dt>Execution</dt><dd>Automated / CTest</dd></div>
              </dl>
              <div className="verificationLinks">
                <Link className="verificationButton" to="/verification/ver-num-001">View verification case</Link>
              </div>
            </article>
          </div>
        </section>

        <section className="verificationSection verificationCallout">
          <h2>Current Verification Baseline</h2>
          <p>
            The current SDF Light verification baseline covers free flight, rotating surface contact (B19),
            principal-axis and torque-free gyroscopic rotation, the complete implemented coordinate-frame
            chain, propulsion force/torque generation and numerical convergence. These automated cases are
            maintained as permanent regression evidence and are executed through GoogleTest
            and CTest. The maintainer confirmed a 100% pass rate for the local T10 run.
          </p>
        </section>

        <section className="verificationSection verificationCallout">
          <h2>Verification vs. Validation</h2>
          <p>
            <strong>Verification</strong> asks whether SDF correctly solves the mathematical
            model that has been implemented. <strong>Validation</strong> asks whether that
            mathematical model represents physical reality with sufficient fidelity for a
            given application. The current SDF release effort is focused on verification;
            validation against experimental or flight data is a separate activity.
          </p>
        </section>

      </main>
    </Layout>
  );
}
