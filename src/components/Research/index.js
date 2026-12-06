import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { issueUrl, questionUrl } from '../../data/research';
import './styles.css';

const navigation = [
  ['Overview', '/research'],
  ['Research Questions', '/research/questions'],
  ['Scientific Reports', '/research/reports'],
  ['Scientific Discussions', '/research/discussions'],
];

export function ResearchLayout({ title, description, active, children }) {
  return (
    <Layout title={title + ' | SDF Research'} description={description}>
      <main className="researchContainer">
        <nav className="researchNav" aria-label="Research navigation">
          {navigation.map(([label, path]) => (
            <Link key={path} to={path} className={active === path ? 'researchNavActive' : undefined}
              aria-current={active === path ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        {children}
      </main>
    </Layout>
  );
}

export function ResearchHero({ eyebrow = 'SDF Research', title, children }) {
  return <header className="researchHero"><div className="researchEyebrow">{eyebrow}</div><h1>{title}</h1>{children}</header>;
}

export function StudyCard({ study }) {
  return (
    <article className="researchCard">
      <div className="researchCardHeader"><span className="researchEyebrow">{study.id}</span><span className="researchStatus">{study.status}</span></div>
      <h2>{study.title}</h2>
      <p>{study.objective}</p>
      <dl className="researchMeta">
        <div><dt>Research field</dt><dd>{study.field}</dd></div>
        <div><dt>Research type</dt><dd>{study.type}</dd></div>
        <div><dt>Scientific report</dt><dd>{study.report?.published ? 'Published' : 'Not yet published'}</dd></div>
      </dl>
      <Link className="researchButton" to={questionUrl(study)}>View research question</Link>
    </article>
  );
}

export function ReportCard({ study }) {
  const report = study.report;
  const pdfUrl = useBaseUrl(report?.pdfPath || '');
  if (!report?.published) return null;
  return (
    <article className="researchCard">
      <div className="researchEyebrow">{study.id} · Scientific report</div>
      <h2>{report.title || study.title}</h2>
      <p>{report.abstract}</p>
      <dl className="researchMeta">
        <div><dt>Authors</dt><dd>{report.authors.join(', ')}</dd></div>
        <div><dt>Publication date</dt><dd>{report.date}</dd></div>
        <div><dt>Revision</dt><dd>{report.revision}</dd></div>
        <div><dt>SDF version / commit</dt><dd>{report.sdfVersion}</dd></div>
        <div><dt>Review status</dt><dd>{report.reviewStatus}</dd></div>
      </dl>
      <div className="researchLinks">
        {report.pdfPath && <a className="researchButton" href={pdfUrl} target="_blank" rel="noopener noreferrer">Read PDF</a>}
        {report.doiUrl && <a href={report.doiUrl}>DOI</a>}
        {report.sourceUrl && <a href={report.sourceUrl}>Manuscript source</a>}
        {report.dataUrl && <a href={report.dataUrl}>Data and reproducibility</a>}
        {report.referencesUrl && <a href={report.referencesUrl}>References</a>}
        <Link to={questionUrl(study)}>Research question</Link>
        {study.discussionUrl && <a href={study.discussionUrl}>Scientific discussion</a>}
      </div>
    </article>
  );
}

export function StudyDetail({ study }) {
  return (
    <ResearchLayout title={study.id + ' — ' + study.title} description={study.objective} active="/research/questions">
      <Link className="researchBack" to="/research/questions">← All research questions</Link>
      <ResearchHero eyebrow={study.id + ' · ' + study.status} title={study.title}><p>{study.objective}</p></ResearchHero>
      <dl className="researchMeta researchPanel">
        <div><dt>Research field</dt><dd>{study.field}</dd></div>
        <div><dt>Research type</dt><dd>{study.type}</dd></div>
        <div><dt>Status</dt><dd>{study.status}</dd></div>
      </dl>
      <section className="researchSection"><h2>Research Questions</h2><ol>{study.questions.map(q => <li key={q}>{q}</li>)}</ol></section>
      <section className="researchSection"><h2>Hypothesis</h2><p>{study.hypothesis}</p></section>
      <section className="researchSection"><h2>Planned Methodology</h2><ol>{study.methodology.map(item => <li key={item}>{item}</li>)}</ol></section>
      <section className="researchSection"><h2>Simulation Capabilities</h2><ul>{study.capabilities.map(item => <li key={item}>{item}</li>)}</ul><Link to="/verification">Explore engineering verification</Link></section>
      <section className="researchSection"><h2>Scope and Limitations</h2><p>{study.limitations}</p></section>
      <section className="researchSection"><h2>Related Work</h2><div className="researchGrid">{study.issues.map(issue => <a className="researchCard researchIssue" key={issue.number} href={issueUrl(issue.number)}><span className="researchEyebrow">{issue.id} · #{issue.number}</span><strong>{issue.title} ↗</strong></a>)}</div></section>
      <section className="researchSection"><h2>Scientific Report</h2>{study.report?.published ? <ReportCard study={study} /> : <div className="researchPanel"><p>No report has been published yet. Results and conclusions will be added after the investigation and review.</p><Link to="/research/reports">Scientific report library</Link></div>}</section>
      <section className="researchSection"><h2>Scientific Discussion</h2>{study.discussionUrl ? <a href={study.discussionUrl}>Join the discussion</a> : <p>Dedicated scientific discussions are planned. <Link to="/research/discussions">Learn about the planned discussion area.</Link></p>}</section>
    </ResearchLayout>
  );
}
