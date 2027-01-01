import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import '../../css/mathematics.css';

export default function SurfaceContact() {
  return (
    <Layout title="Surface Contact Dynamics" description="Impact, support, lunar rotation and accelerometer response in SDF Light.">
      <main className="mathContainer">
        <h1>Surface Contact Dynamics</h1>
        <section className="mathSection">
          <p>At the lunar equator, a stationary lander travels at <strong>4.62444 m/s</strong> in the
            Moon-centered inertial frame (MCI). Its velocity relative to the ground is zero.
            Setting inertial velocity to zero would make the surface move east beneath it.</p>
          <p>SDF Light models a rigid spherical Moon, a single spacecraft reference point and
            ideal sticking contact. The Moon rotates about the MCI z-axis at a constant
            2.6617 × 10⁻⁶ rad/s. The reference radius is 1,737,400 m. All translation vectors
            below use MCI coordinates and SI units.</p>
          <h2>Detecting contact</h2>
          <BlockMath math={String.raw`r=\|\mathbf r\|,\quad \mathbf n=\mathbf r/r,\quad \mathbf r_c=R\mathbf n`} />
          <BlockMath math={String.raw`\mathbf v_s=\boldsymbol\omega\times\mathbf r_c,\qquad \mathbf u=\mathbf v^- - \mathbf v_s`} />
          <p>After a free-flight step, r ≤ R triggers a contact evaluation. The model projects
            the position onto the sphere for an incoming impact. The outward normal is local
            to the actual contact point, even when the vehicle misses the planned landing site.
            Time of impact is resolved at step boundaries without substep interpolation.</p>
          <h2>Impact and energy loss</h2>
          <p>Only a normal relative velocity below −10⁻¹² m/s triggers an impulse. The approach
            speed is positive on descent. A perfectly inelastic sticking impact removes both
            normal and tangential relative velocity.</p>
          <BlockMath math={String.raw`v_{\rm imp}=-\mathbf u\cdot\mathbf n,\qquad \mathbf J=-m\mathbf u`} />
          <BlockMath math={String.raw`\mathbf v^+=\mathbf v^-+\mathbf J/m=\mathbf v_s`} />
          <p>The relative translational kinetic energy removed is ½m‖u‖². The
            <Link to="/mathematics/impact"> structural damage model</Link> uses only ½m v<sub>imp</sub>².
            Damage is evaluated once per resolved impact. A second touchdown after separation
            is a new event. Angular velocity is matched to the surface without modeling a finite
            collision duration or an angular impulse history.</p>
          <h2>Required support and release</h2>
          <p>At the start of a supported step, the gravity model supplies local acceleration.
            The current body orientation rotates actual engine forces into MCI. These include
            any residual thrust while an actuator approaches a zero command.</p>
          <BlockMath math={String.raw`\mathbf g=-\mu\mathbf r/r^3,\qquad \mathbf F_e=m\mathbf g+\mathbf F_T`} />
          <BlockMath math={String.raw`\mathbf a_s=\boldsymbol\omega\times(\boldsymbol\omega\times\mathbf r)`} />
          <BlockMath math={String.raw`\mathbf F_* = m\mathbf a_s-\mathbf F_e,\qquad N=\mathbf F_*\cdot\mathbf n`} />
          <BlockMath math={String.raw`\mathbf F_{*,t}=\mathbf F_*-N\mathbf n,\quad \mathbf F_C=\begin{cases}\mathbf F_* & N>0\\ \mathbf 0 & N\leq 0\end{cases}`} />
          <p>Positive support supplies the full required tangential force as well. This assumes
            unlimited static friction. At zero or negative required support the constraint
            releases. Free flight advances the same step once. At the equator with radial thrust,
            the release threshold is m(g − ω²R), where g is the local gravity magnitude.</p>
          <h2>Motion while supported</h2>
          <p>Let Q be the rotation about the lunar axis through ωΔt and q its unit quaternion.
            The attitude maps spacecraft body frame (SBF) vectors to MCI. Left multiplication
            applies the inertial rotation. The radius and quaternion are normalized each step.</p>
          <BlockMath math={String.raw`\mathbf r'=R\frac{Q\mathbf r}{\|Q\mathbf r\|},\qquad \mathbf v'=\boldsymbol\omega\times\mathbf r'`} />
          <BlockMath math={String.raw`q'_{IB}=\operatorname{normalize}(q\otimes q_{IB}),\qquad \boldsymbol\omega_{SBF}=R(q'_{IB})^T\boldsymbol\omega`} />
          <p>The geometric check allows 10⁻⁸ m of radial round-off for established contact.
            At initialization, a point within 10⁻⁸ m of the surface and within 10⁻¹⁰ m/s
            of its velocity starts bound without impact damage. Sliding, tipping, leg compliance,
            terrain slopes and individual contact moments are outside this model.</p>
          <h2>What the accelerometer measures</h2>
          <BlockMath math={String.raw`G=\frac{\|\mathbf a-\mathbf g\|}{g_0}=\frac{\|\mathbf F_T+\mathbf F_C\|}{m g_0}`} />
          <p>With g₀ = 9.80665 m/s², an unpowered free fall reads zero. With the configured
            surface gravity of 1.635 m/s², a supported vehicle reads about 0.166722 g at the
            equator and 0.166724 g at the poles. The impact sample retains the free-flight
            acceleration. The next supported step includes contact forces. No impact peak is inferred.</p>
          <p><Link to="/verification/ver-tra-003">Inspect the tests and touchdown telemetry</Link>
            {' · '}<Link to="/simulation/data-flow#propagation">Follow the runtime sequence</Link></p>
        </section>
      </main>
    </Layout>
  );
}
