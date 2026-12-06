import React from 'react';
import Link from '@docusaurus/Link';
import { ResearchLayout, ResearchHero, ReportCard } from '../../components/Research';
import { publishedReports } from '../../data/research';

export default function ScientificReports() {
  return <ResearchLayout title="Scientific Reports" description="SDF scientific report library and reproducibility information." active="/research/reports">
    <ResearchHero title="Scientific Reports"><p>Scientific manuscripts will document research questions, methods, quantitative findings, limitations and the evidence required to reproduce them.</p></ResearchHero>
    {publishedReports.length ? <div className="researchGrid">{publishedReports.map(study => <ReportCard key={study.id} study={study}/>)}</div> : <section className="researchPanel"><h2>No reports published yet</h2><p>The first report is planned under SR01. No results or publication claims are made before the investigation and review are complete.</p><Link className="researchButton" to="/research/questions/sr01">View SR01 research specification</Link></section>}
    <section className="researchSection" style={{marginTop: '2rem'}}><h2>Publication and Reproducibility</h2><p>Published records will identify authors, date, revision, SDF version or commit, manuscript PDF, and available source and datasets. A DOI may be added when assigned by a repository.</p><p>Internal technical review is not equivalent to independent external scientific peer review. Each report will explicitly identify its review status.</p></section>
  </ResearchLayout>;
}
