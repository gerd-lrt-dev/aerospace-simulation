import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const pillars = [
  ['01', 'Scientific Research', 'Research questions, hypotheses and computational investigations.'],
  ['02', 'Mathematical Modelling', 'Transparent physical models, assumptions and equations of motion.'],
  ['03', 'Verification', 'Analytical reference cases, automated tests and numerical evidence.'],
  ['04', 'Reproducibility', 'Documented methods, scientific reports and research datasets.'],
];

export default function Home() {
  const heroLogo = useBaseUrl('/img/About/logo.png');

  return (
    <Layout
      title="Spaceflight Dynamics Framework – Computational Aerospace Research"
      description="Open-source, research-driven C++ simulation framework for spacecraft dynamics, numerical methods, guidance and control.">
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
              <p className={styles.eyebrow}>OPEN SOURCE · COMPUTATIONAL AEROSPACE RESEARCH</p>
              <h1 className={styles.logoTitle}>
                <img src={heroLogo} alt="Spaceflight Dynamics Framework" className={styles.logo} />
              </h1>
              <p className={styles.headline}>From scientific questions to reproducible simulation results.</p>
              <p className={styles.description}>
                An open-source C++ simulation framework for the scientific investigation
                of spacecraft dynamics, numerical methods, guidance and control.
              </p>
              <div className={styles.actions}>
                <Link className={styles.primary} to="/research">Explore Research <span aria-hidden="true">→</span></Link>
                <Link className={styles.secondary} to="/about">Explore the Framework</Link>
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
          <p className={styles.sectionLabel}>RESEARCH & ENGINEERING FOUNDATION</p>
          <h2 id="capabilities-title">Scientific questions drive development.</h2>
          <div className={styles.cards}>
            {pillars.map(([number, title, description]) => (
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
