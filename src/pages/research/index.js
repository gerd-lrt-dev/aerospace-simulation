import React from 'react';
import Link from '@docusaurus/Link';
import { ResearchLayout, ResearchHero, StudyCard } from '../../components/Research';
import { researchStudies, publishedReports } from '../../data/research';

export default function ResearchOverview() {
  return (
    <ResearchLayout title="Scientific Research" description="Research-driven development, open investigations and reproducible scientific results." active="/research">
      <ResearchHero title="Scientific Research"><p>From scientific questions to reproducible simulation results. SDF is evolving into an open scientific simulation environment in which research questions guide the development of new capabilities.</p></ResearchHero>
      <div className="researchGrid">
        <article className="researchCard"><div className="researchEyebrow">{researchStudies.length} registered</div><h2>Research Questions</h2><p>Explore open investigations, hypotheses, methods and associated engineering work.</p><Link className="researchButton" to="/research/questions">Explore questions</Link></article>
        <article className="researchCard"><div className="researchEyebrow">{publishedReports.length} published</div><h2>Scientific Reports</h2><p>Publication-style manuscripts, results, datasets and reproducibility information.</p><Link className="researchButton" to="/research/reports">Browse reports</Link></article>
        <article className="researchCard"><div className="researchEyebrow">Planned</div><h2>Scientific Discussions</h2><p>A future space for proposing research questions, discussing methods and reviewing findings.</p><Link className="researchButton" to="/research/discussions">Discussion area</Link></article>
      </div>
      <section className="researchSection" id="research-direction" style={{marginTop: '2rem'}}>
        <div className="researchEyebrow">Initial scientific focus</div>
        <h2>Nonlinear spacecraft dynamics in multi-body gravitational environments</h2>
        <p>Our research direction centers on the behavior and predictability of spacecraft motion in multi-body gravitational environments. The Earth–Moon system is the initial reference environment.</p>
        <div className="researchGrid">
          {[
            ['Orbital Stability & Gravitational Perturbations', 'Investigate orbital stability and the influence of gravitational perturbations in the Earth–Moon system.'],
            ['Numerical Accuracy & Predictability', 'Examine numerical accuracy, model fidelity and long-term predictability.'],
            ['Trajectory Sensitivity', 'Study the sensitivity of trajectories to initial conditions and model uncertainties.'],
            ['Coupled Spacecraft Dynamics', 'Investigate coupled translational and rotational spacecraft dynamics.'],
          ].map(([title, description]) => (
            <article className="researchCard" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <article className="researchCard" style={{marginTop: '1rem'}}>
          <div className="researchEyebrow">Planned milestone · SDF v1.0</div>
          <h3>Multi-Body Dynamics Foundation</h3>
          <p>Following SDF Light v0.2 with RK4 integration, extended verification and an initial Scientific Report, v1.0 will establish generalized gravitational dynamics, initially demonstrated in the Earth–Moon–spacecraft system. Subsequent extensions will follow scientific need rather than feature count.</p>
          <p>The existing SR01 investigation is a proposed numerical study in an idealized two-body lunar model. It prepares the numerical foundation for later investigations; the multi-body research directions above are not yet completed studies or implemented capabilities.</p>
          <Link to="/about">Explore the development roadmap →</Link>
          <p style={{marginTop: '1rem', marginBottom: 0}}><a href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/milestones">GitHub milestones</a></p>
        </article>
      </section>
      <section className="researchSection" style={{marginTop: '2rem'}}><h2>Research-driven Development</h2><ol className="researchWorkflow">{['Research proposal','Scientific discussion','Framework development','Scientific investigation','Scientific report'].map((step,i) => <li key={step}><span className="researchEyebrow">{String(i+1).padStart(2,'0')}</span><strong>{step}</strong></li>)}</ol><p>Scientific investigations and software verification are complementary: verification establishes confidence in an implementation, while research addresses a defined scientific question using documented methods and evidence.</p></section>
      <section className="researchSection"><h2>Current Research</h2><div className="researchGrid">{researchStudies.filter(s => s.status !== 'Completed').map(study => <StudyCard key={study.id} study={study}/>)}</div></section>
    </ResearchLayout>
  );
}
