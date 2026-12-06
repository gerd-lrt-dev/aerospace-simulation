import React from 'react';
import Link from '@docusaurus/Link';
import { ResearchLayout, ResearchHero } from '../../components/Research';

const categories = [
  ['Research Proposals','New scientific questions and investigation proposals'],
  ['Scientific Discussions','Scientific exchange and interpretation'],
  ['Mathematical Modelling','Physical assumptions and mathematical models'],
  ['Numerical Methods','Integration, error analysis and numerical algorithms'],
  ['Report Review','Constructive technical review of manuscripts'],
  ['Reproducibility','Replication, datasets and verification of findings'],
];

export default function ScientificDiscussions() {
  return <ResearchLayout title="Scientific Discussions" description="Planned scientific community and discussion categories." active="/research/discussions">
    <ResearchHero eyebrow="Research community · Planned" title="Scientific Discussions"><p>A dedicated space for engineers, researchers and students to formulate scientific questions, discuss methodology and critically examine results.</p></ResearchHero>
    <section className="researchPanel"><h2>Discussion platform in preparation</h2><p>The forum is not active yet. GitHub Discussions and embedded discussion threads are planned for the next implementation phase. Until then, existing research specifications can be accessed through the research question pages.</p><Link className="researchButton" to="/research/questions">Browse research questions</Link></section>
    <section className="researchSection" style={{marginTop: '2rem'}}><h2>Planned Categories</h2><div className="researchGrid">{categories.map(([title,description]) => <article className="researchCard" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="researchSection"><h2>Scientific Exchange</h2><p>Contributions should distinguish hypotheses from measured findings, provide references where applicable, describe assumptions and limitations, and engage constructively with alternative explanations.</p></section>
  </ResearchLayout>;
}
