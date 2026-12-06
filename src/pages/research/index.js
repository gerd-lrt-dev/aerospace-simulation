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
      <section className="researchSection" style={{marginTop: '2rem'}}><h2>Research-driven Development</h2><ol className="researchWorkflow">{['Research proposal','Scientific discussion','Framework development','Scientific investigation','Scientific report'].map((step,i) => <li key={step}><span className="researchEyebrow">{String(i+1).padStart(2,'0')}</span><strong>{step}</strong></li>)}</ol><p>Scientific investigations and software verification are complementary: verification establishes confidence in an implementation, while research addresses a defined scientific question using documented methods and evidence.</p></section>
      <section className="researchSection"><h2>Current Research</h2><div className="researchGrid">{researchStudies.filter(s => s.status !== 'Completed').map(study => <StudyCard key={study.id} study={study}/>)}</div></section>
    </ResearchLayout>
  );
}
