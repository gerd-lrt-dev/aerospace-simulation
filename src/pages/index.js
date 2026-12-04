import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const capabilities = [
  ['01', '6DoF Dynamics', 'Rigid-body translation, rotation and numerical propagation.'],
  ['02', 'Propulsion & Control', 'Modular engine models, reaction control and guidance algorithms.'],
  ['03', 'Verification Driven', 'Analytical reference cases, automated tests and release qualification.'],
  ['04', 'Open Research Platform', 'An extensible foundation for aerospace research and experimentation.'],
];

export default function Home() {
  const heroLogo = useBaseUrl('/img/About/logo.png');

  return (
    <Layout
      title="Spaceflight Dynamics Framework – Spacecraft Simulation Platform"
      description="Open-source C++ framework for spacecraft dynamics, propulsion, guidance, control and aerospace simulation.">
      <main className={styles.home}>
        <section className={styles.hero} aria-label="Spaceflight Dynamics Framework introduction">
          <div className={styles.backdrop} aria-hidden="true" />
          <div className={styles.grid} aria-hidden="true" />
          <div className={styles.orbitScene} aria-hidden="true">
            <div className={styles.orbit}><i /></div>
            <div className={styles.orbitSecondary}><i /></div>
          </div>
          <div className={styles.inner}>
            <div className={styles.intro}>
              <p className={styles.eyebrow}>OPEN SOURCE · AEROSPACE SIMULATION</p>
              <h1 className={styles.logoTitle}>
                <img src={heroLogo} alt="Spaceflight Dynamics Framework" className={styles.logo} />
              </h1>
              <p className={styles.headline}>Build, verify and extend spacecraft simulation software.</p>
              <p className={styles.description}>
                An open-source C++ framework for 6DoF spacecraft dynamics,
                propulsion, guidance and control, numerical simulation and telemetry.
              </p>
              <div className={styles.actions}>
                <Link className={styles.primary} to="/about">Explore Project Details <span aria-hidden="true">→</span></Link>
                <Link className={styles.secondary} to="/simulation/architecture/">View Architecture</Link>
              </div>
            </div>
            <aside className={styles.status} aria-label="Current project status">
              <p className={styles.statusLabel}><span className={styles.dot} /> CURRENT MILESTONE</p>
              <p className={styles.version}>M02 <span>/ v0.1</span></p>
              <h2>SDF Light Release</h2>
              <div className={styles.statusLine}><span>6DoF Core</span><strong>Completed</strong></div>
              <div className={styles.statusLine}><span>Code freeze</span><strong>Established</strong></div>
              <div className={styles.statusLine}><span>Verification & acceptance</span><strong className={styles.active}>In progress</strong></div>
              <p className={styles.statusNote}>Pre-release · Release qualification</p>
            </aside>
          </div>
          <span className={styles.credit}>AI-generated background image</span>
        </section>
        <section className={styles.capabilities} aria-labelledby="capabilities-title">
          <p className={styles.sectionLabel}>ENGINEERING FOUNDATION</p>
          <h2 id="capabilities-title">Built for simulation. Designed to evolve.</h2>
          <div className={styles.cards}>
            {capabilities.map(([number, title, description]) => (
              <article className={styles.card} key={number}>
                <span className={styles.number}>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
