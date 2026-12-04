import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import '../../css/verification.css';

const sourceRoot = 'https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/blob/main/tests/verification/VER-ROT/';
const testNames = [
  'InitialGyroscopicDerivativeMatchesAnalyticalSolution',
  'AngularVelocityMatchesIndependentReference',
  'RotationalEnergyRemainsBounded',
  'AngularMomentumMagnitudeRemainsBounded',
  'QuaternionNormalizationVerification',
  'SmallerTimestepReducesError',
];

export default function VerRot002() {
  return (
    <Layout
      title="VER-ROT-002 | Torque-Free Gyroscopic Rotation"
      description="Verification of nonlinear gyroscopic coupling, rotational invariants, quaternion normalization and timestep convergence in SDF">
      <main className="verificationContainer">
        <section className="verificationHero verificationHeroCompact">
          <div className="verificationEyebrow">VER-ROT-002 · PASS</div>
          <h1>Torque-Free Gyroscopic Rotation</h1>
          <p>
            Six automated tests verify nonlinear multi-axis rigid-body rotation of an
            asymmetric spacecraft without external torque, from the initial derivative
            to numerical propagation and conservation of physical invariants.
          </p>
          <div className="verificationLinks">
            <Link className="verificationButton secondary" to="/mathematics/rotationalDynamics">Open mathematical model</Link>
            <Link className="verificationTextLink" to="/verification">Back to Verification</Link>
          </div>
        </section>

        <section className="verificationSection">
          <h2>Verification Objective</h2>
          <p>
            Unlike VER-ROT-001, this case deliberately activates gyroscopic coupling:
            the diagonal inertia tensor has three unequal principal moments and the
            initial angular velocity has nonzero components on all three body axes.
            Angular acceleration therefore remains nonzero even with zero applied torque.
          </p>
          <div className="verificationScope">
            <div><strong>Verified</strong><span>Nonlinear rotational dynamics and numerical propagation</span></div>
            <div><strong>Reference</strong><span>Analytical equations, independent DOP853 solution and physical invariants</span></div>
            <div><strong>Frame</strong><span>Spacecraft body-fixed frame (SBF)</span></div>
            <div><strong>Automation</strong><span>GoogleTest + CTest</span></div>
          </div>
        </section>

        <section className="verificationSection">
          <h2>Mathematical Reference</h2>
          <BlockMath math={'\\dot{\\boldsymbol{\\omega}}=\\mathbf I^{-1}\\left[\\boldsymbol{\\tau}-\\boldsymbol{\\omega}\\times(\\mathbf I\\boldsymbol{\\omega})\\right],\\quad \\boldsymbol{\\tau}=0'} />
          <p>For the selected diagonal tensor, Euler's torque-free equations reduce to:</p>
          <BlockMath math={'\\begin{aligned} I_x\\dot\\omega_x&=(I_y-I_z)\\omega_y\\omega_z\\\\ I_y\\dot\\omega_y&=(I_z-I_x)\\omega_z\\omega_x\\\\ I_z\\dot\\omega_z&=(I_x-I_y)\\omega_x\\omega_y\\end{aligned}'} />
          <p>The independent physical invariants are rotational kinetic energy and angular momentum magnitude:</p>
          <BlockMath math={'E_{rot}=\\tfrac12\\boldsymbol\\omega^T\\mathbf I\\boldsymbol\\omega,\\qquad L=\\|\\mathbf I\\boldsymbol\\omega\\|_2'} />
          <p>
            Both are constant in ideal torque-free motion. Forward Euler introduces a bounded
            discretization drift; the tests monitor the maximum relative deviation throughout
            the integration interval rather than requiring exact conservation.
          </p>
        </section>

        <section className="verificationSection">
          <h2>Reference Configuration</h2>
          <div className="verificationDataGrid">
            <div><span>Inertia tensor (SBF)</span><code>diag(100, 200, 300) kg·m²</code></div>
            <div><span>Initial angular velocity (SBF)</span><code>(0.1, 0.2, 0.3) rad/s</code></div>
            <div><span>External torque (SBF)</span><code>(0, 0, 0) N·m</code></div>
            <div><span>Initial quaternion (w, x, y, z)</span><code>(1, 0, 0, 0)</code></div>
            <div><span>Integrator</span><code>Forward Euler; quaternion normalization</code></div>
            <div><span>Default timestep</span><code>0.01 s</code></div>
          </div>
          <p>
            The independent numerical reference is documented in the test specification as
            SciPy solve_ivp with DOP853, rtol = 2.3e-14 and atol = 2e-14,
            applied to Euler's rigid-body equations independently of the SDF integrator.
          </p>
        </section>

        <section className="verificationSection">
          <h2>Reference Data and Tolerances</h2>
          <h3>TC1 — Initial Gyroscopic Angular Acceleration</h3>
          <BlockMath math={'\\dot{\\boldsymbol\\omega}_0=(-0.06,\\;0.03,\\;-0.006666666666666667)\\;\\mathrm{rad/s^2}'} />
          <p>At t = 0, all components must be finite and agree within 1e-12 rad/s² absolute component tolerance.</p>

          <h3>TC2 — Torque-Free Angular Velocity Evolution</h3>
          <p>100 steps of 0.01 s; independent terminal reference at 1 s:</p>
          <BlockMath math={'\\boldsymbol\\omega_{ref}=\\begin{bmatrix}0.0370354933652774\\\\0.2205184169886715\\\\0.2951675387351000\\end{bmatrix}\\;\\mathrm{rad/s}'} />
          <BlockMath math={'\\|\\boldsymbol\\omega_{SDF}-\\boldsymbol\\omega_{ref}\\|_2<2\\times10^{-4}\\;\\mathrm{rad/s}'} />

          <h3>TC3 — Rotational Kinetic Energy Conservation</h3>
          <p>1,000 steps of 0.01 s (10 s). Initial energy: 18 J; absolute initial-value tolerance: 1e-12 J.</p>
          <BlockMath math={'\\max_k\\frac{|E_k-E_0|}{E_0}<3\\times10^{-3}'} />
          <p>Indicative Forward Euler terminal energy: 18.03669404768 J; relative drift: approximately 2.03856e-3.</p>

          <h3>TC4 — Angular Momentum Magnitude Conservation</h3>
          <p>1,000 steps of 0.01 s (10 s). Body-frame momentum components may evolve; its magnitude is the invariant.</p>
          <BlockMath math={'\\mathbf L_0=(10,40,90)\\;\\mathrm{kg\\,m^2/s},\\qquad L_0=\\sqrt{9800}'} />
          <BlockMath math={'\\max_k\\frac{|L_k-L_0|}{L_0}<10^{-3}'} />
          <p>
            Initial vector: Eigen isApprox with relative precision 1e-12; initial magnitude
            absolute tolerance: 1e-12 kg·m²/s. Indicative Forward Euler terminal magnitude:
            99.05796462581 kg·m²/s; relative drift: approximately 6.36550e-4.
          </p>

          <h3>TC5 — Quaternion Normalization</h3>
          <p>1,000 steps of 0.01 s (10 s), using updated angular velocity for the production attitude update. The integrator explicitly normalizes the quaternion after every step.</p>
          <BlockMath math={'\\max_k\\left|\\|q_k\\|_2-1\\right|<10^{-12}'} />

          <h3>TC6 — Timestep Convergence</h3>
          <p>Three independent runs to t = 1 s, using the same independent reference as TC2:</p>
          <div className="verificationDataGrid">
            <div><span>0.020 s · 50 steps</span><code>Expected error ≈ 2.02362566e-4 rad/s</code></div>
            <div><span>0.010 s · 100 steps</span><code>Expected error ≈ 1.01160320e-4 rad/s</code></div>
            <div><span>0.005 s · 200 steps</span><code>Expected error ≈ 5.05748381e-5 rad/s</code></div>
          </div>
          <BlockMath math={'0<e_{0.005}<e_{0.010}<e_{0.020}'} />
          <BlockMath math={'0.40<\\frac{e_{0.010}}{e_{0.020}}<0.60,\\qquad 0.40<\\frac{e_{0.005}}{e_{0.010}}<0.60'} />
          <p>
            The ratio bounds verify the expected first-order behavior of Forward Euler.
            Finite-state checks accompany the numerical acceptance criteria.
            The indicative Euler values above are reference calculations, not recorded test residuals.
          </p>
        </section>

        <section className="verificationSection">
          <h2>SDF Execution Path</h2>
          <div className="verificationPipeline">
            <span>Inertia + angular velocity + zero torque</span><b>→</b>
            <span>RigidBodyRotationalModel</span><b>→</b>
            <span>physics::computeAngAcc</span><b>→</b>
            <span>computeAngVel</span><b>→</b>
            <span>computeAttitude (TC5)</span>
          </div>
          <p>
            Each test uses a fresh GoogleTest fixture and the production rotational model
            and Euler integrator. Energy and momentum are independently calculated in
            the test code. No frontend or alternative production dynamics are required.
          </p>
        </section>

        <section className="verificationSection">
          <h2>Result</h2>
          <div className="verificationResultPass">
            <div className="verificationResultMark">PASS</div>
            <div>
              <strong>All six VER-ROT-002 test cases passed.</strong>
              <p>The maintainer reported 72/72 tests passing in the complete local CTest suite, including VER-ROT-002.</p>
            </div>
          </div>
          <pre className="verificationCode"><code>{testNames.map(name => 'VER_ROT_002_GyroscopicRotation.' + name).join('\n') + '\n\nReported local result: 72/72 tests passed'}</code></pre>
          <p>Individual execution residuals and a CI log were not supplied; the result above is the reported local acceptance run.</p>
          <div className="verificationLinks">
            <Link className="verificationButton secondary" href={sourceRoot + 'VER-ROT-002_Verification_Test_Case_Expanded.md'}>Open test specification</Link>
            <Link className="verificationTextLink" href={sourceRoot + 'VER_ROT_002_GyroscopicDerivative.cpp'}>View C++ test source</Link>
          </div>
        </section>

        <section className="verificationSection verificationCallout">
          <h2>Scope of Evidence</h2>
          <p>
            VER-ROT-002 verifies the selected asymmetric torque-free reference configuration,
            bounded conservation behavior and first-order convergence over the specified intervals.
            Quaternion normalization alone does not establish attitude accuracy or sign convention.
            This case does not validate external torque models, arbitrary inertia tensors,
            long-duration stability or complete coupled 6DoF flight behavior.
          </p>
          <Link className="verificationButton secondary" to="/mathematics/rotationalDynamics">Review the rotational dynamics model</Link>
        </section>
      </main>
    </Layout>
  );
}
