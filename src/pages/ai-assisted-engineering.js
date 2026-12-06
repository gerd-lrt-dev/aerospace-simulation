import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import '../css/aiEngineering.css';

export default function AIEngineering() {
  return (
    <Layout
      title="AI-Assisted Engineering & Research | Spaceflight Dynamics Framework"
      description="Transparent AI-assisted engineering and scientific research: human responsibility, independent verification, data integrity and reproducibility in SDF."
    >
      <main className="aiContainer">

        <h1>AI-Assisted Engineering &amp; Research</h1>

        <section className="aiIntro">

          <p>
            The <strong>Spaceflight Dynamics Framework (SDF)</strong> is developed
            using a modern AI-assisted engineering workflow that combines classical
            software engineering, aerospace simulation development, and large-language-model-supported
            collaboration.
          </p>

          <p>
            The use of AI within the project is not intended to replace engineering
            decisions, architectural ownership, or technical understanding. Instead,
            AI is used as an <strong>engineering acceleration and structuring tool</strong>{' '}
            that supports iteration speed, documentation quality, architecture exploration,
            brainstorming, and workflow efficiency.
          </p>

          <p>
            AI assistance can also include drafting code, test cases, analysis scripts and
            technical documentation. Such contributions are subject to the same engineering
            review, testing and traceability requirements as other contributions. The project
            team remains accountable for the resulting software and scientific work.
          </p>

          <p>
            AI support is therefore integrated as part of a pragmatic engineering workflow:
            repetitive work can be accelerated, documentation quality can be improved,
            architectural ideas can be explored faster, and implementation concepts can be
            discussed interactively while engineering ownership and validation remain human-driven.
          </p>

        </section>

        <section className="aiSection">

          <h2>Why AI-Assisted Engineering &amp; Research?</h2>

          <p>
            Modern engineering workflows are evolving rapidly. Large language models and
            AI-supported tooling are increasingly becoming part of software development,
            systems engineering, documentation workflows, and technical communication.
          </p>

          <p>
            Within SDF, AI is treated as a productivity and engineering support tool rather
            than an autonomous developer. The goal is not to automate engineering judgment,
            but to improve iteration speed, maintain architectural consistency, reduce
            repetitive workload, and accelerate exploration of technical ideas.
          </p>

          <p>
            This is especially valuable in a research-oriented project environment where
            architecture discussions, subsystem decomposition, documentation, and future
            design exploration consume significant development time in addition to actual
            implementation work.
          </p>

        </section>

        <section className="aiSection">

          <h2>Current Areas of AI Support</h2>

          <p>
            AI support is used across engineering workflows. Its outputs require review
            appropriate to their technical and scientific significance:
          </p>

          <ul>
            <li>Architecture brainstorming and subsystem decomposition</li>
            <li>Frontend structure and UI workflow discussions</li>
            <li>Documentation drafting and refinement</li>
            <li>Doxygen documentation support</li>
            <li>Diagram structure and visualization ideas</li>
            <li>Release communication and project presentation</li>
            <li>Issue refinement and milestone structuring</li>
            <li>Naming discussions and terminology consistency</li>
            <li>Open-source onboarding concepts</li>
            <li>Website content and engineering communication</li>
            <li>Refactoring planning and workflow analysis</li>
            <li>Research-oriented brainstorming and future direction exploration</li>
            <li>Drafting implementation code, test cases and documentation</li>
            <li>Exploring numerical methods and preparing reproducible analysis scripts</li>
          </ul>

        </section>

        <section className="aiSection">

          <h2>Human Engineering Responsibility</h2>

          <p>
            AI-generated suggestions are treated as engineering support material
            and are reviewed before integration into the project.
          </p>

          <p>
            Architectural decisions, simulation behavior, propulsion models,
            mathematical formulations, subsystem interactions, validation logic,
            and implementation choices remain the responsibility of human contributors and reviewers.
          </p>

          <p>
            This is especially important in a technically-oriented simulation framework
            where correctness, maintainability, traceability, and subsystem consistency
            are critical.
          </p>

        </section>

        <section className="aiSection">

          <h2>Examples of AI-Assisted Workflow</h2>

          <p>
            Typical workflows within the project often combine human engineering
            direction with AI-assisted iteration support:
          </p>

          <ul>
            <li>Initial engineering idea or architectural problem definition</li>
            <li>Discussion of subsystem boundaries and responsibilities</li>
            <li>Exploration of alternative implementation structures</li>
            <li>Refinement of interfaces, DTOs, or dataflow concepts</li>
            <li>Generation of supporting documentation and diagrams</li>
            <li>Final engineering review, testing and approved integration into the codebase</li>
          </ul>

          <p>
            This workflow allows repetitive engineering overhead to be reduced while
            preserving technical ownership and implementation responsibility.
          </p>

        </section>

        <section className="aiSection" id="research-policy">
          <div className="aiPolicyEyebrow">Scientific integrity · SDF policy</div>
          <h2>AI Research Policy</h2>
          <p>
            As SDF evolves toward research-driven development, AI may support scientific
            investigations, but it does not constitute a scientific authority or a source
            of empirical evidence. The following principles define the project's expectations
            for AI-assisted research and scientific reports.
          </p>
          <div className="aiPolicyGrid">
            {[
              ['01', 'Human Responsibility', 'Human authors and reviewers remain accountable for research questions, methodology, interpretation and conclusions. AI suggestions must not substitute for scientific judgment.'],
              ['02', 'Mathematical Correctness', 'AI-assisted equations, derivations, assumptions and numerical methods must be checked against mathematical reasoning, trusted references or independently established solutions.'],
              ['03', 'Independent Verification', 'An AI response alone is not independent verification evidence. Reference solutions must have documented provenance and be independently justified; tests and analysis must be executed and reviewed.'],
              ['04', 'Data Integrity', 'Never fabricate simulation results, measurements, citations or references. Preserve original data, identify synthetic or illustrative data, and verify sources and numerical claims.'],
              ['05', 'Reproducibility', 'Document software versions, configurations, numerical methods, datasets and executable analysis procedures. Scientific findings must remain traceable to evidence rather than AI-generated explanations.'],
              ['06', 'AI Disclosure', 'Disclose material AI assistance in scientific reports, including the tool or model where known, its role, the affected parts of the work and the human checks performed.'],
              ['07', 'Human Authorship', 'AI tools are not listed as scientific authors. Authorship and contributor credit reflect actual human contributions and accountability.'],
            ].map(([number, title, description]) => (
              <article className="aiPolicyCard" key={number}>
                <span className="aiPolicyEyebrow">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className="aiPolicyNote">
            These are SDF project principles, not a claim of compliance with a particular
            journal or external peer-review standard. Where a report is submitted elsewhere,
            the applicable publication and disclosure requirements must also be followed.
          </p>
        </section>

        <section className="aiSection" id="research-workflow">
          <h2>AI-Assisted Scientific Workflow</h2>
          <p>AI can assist at multiple stages of an investigation. Each stage must retain an identifiable human responsibility and a traceable evidential basis.</p>
          <ol>
            <li><strong>Research formulation:</strong> explore candidate questions and hypotheses; humans define the scope and approve the research plan.</li>
            <li><strong>Literature and models:</strong> use AI to identify search terms, compare approaches and draft derivations; inspect original sources and check equations and assumptions.</li>
            <li><strong>Experiment preparation:</strong> support implementation, reference calculations, test design and analysis scripts; review the methodology and execute the relevant tests.</li>
            <li><strong>Simulation and analysis:</strong> evaluate actual recorded outputs using documented procedures; independently check quantitative claims and distinguish numerical error from physical effects.</li>
            <li><strong>Reporting and review:</strong> assist with manuscript structure, language and presentation; human authors check all results, references, limitations and conclusions before publication.</li>
          </ol>
          <p>Explore the <Link to="/research/questions">scientific research questions</Link>, the <Link to="/verification">verification evidence</Link> and the <Link to="/research/reports">scientific report library</Link> for the practical context of these principles.</p>
        </section>

        <section className="aiSection" id="ai-disclosure">
          <h2>AI Disclosure in Scientific Reports</h2>
          <p>Material AI assistance should be recorded in a dedicated statement in each affected report. The following is an illustrative template, not a declaration about any completed SDF investigation:</p>
          <div className="aiDisclosure">
            <p><strong>Tool / model:</strong> Name and version, where available.</p>
            <p><strong>Purpose and scope:</strong> Describe the assistance and the affected parts of the investigation or manuscript.</p>
            <p><strong>Human verification:</strong> Describe source checks, mathematical review, code review, executed tests or independent analysis used to assess the output.</p>
            <p><strong>Responsibility:</strong> The human authors take responsibility for the final scientific content and conclusions.</p>
          </div>
          <p>Preserve relevant prompts, outputs or revision history where needed to understand or reproduce material decisions. A disclosure does not replace the underlying scientific evidence.</p>
        </section>

        <section className="aiSection">

          <h2>AI-Generated Assets</h2>

          <p>
            Some visual assets used throughout the project — including concept art,
            presentation imagery, and project-related visual material — are generated
            using AI-assisted image generation workflows.
          </p>

          <p>
            Examples include:
          </p>

          <ul>
            <li>Website hero images</li>
            <li>Presentation visuals</li>
            <li>Recruiting graphics</li>
            <li>Logo brainstorming and design exploration</li>
            <li>Concept visualization for communication purposes</li>
          </ul>

          <p>
            AI-generated visual assets are primarily used to support communication,
            presentation, and project identity rather than technical validation.
            Illustrative AI-generated imagery must not be presented as simulation output,
            measured data or scientific evidence.
          </p>

        </section>

        <section className="aiSection">

          <h2>Engineering and Research Philosophy</h2>

          <p>
            The integration of AI into SDF reflects the belief that future engineering
            workflows will increasingly combine human expertise with AI-assisted tooling.
          </p>

          <p>
            Rather than replacing engineering thinking, these tools can improve
            accessibility, accelerate iteration, reduce repetitive workload,
            strengthen documentation quality, and support collaborative exploration
            of complex systems.
          </p>

          <p>
            The long-term goal is to support open, reproducible computational aerospace
            research. AI can accelerate the work, but scientific questions, transparent
            methods, verified implementations and documented evidence determine the
            conclusions. Human accountability remains essential.
          </p>

        </section>

      </main>
    </Layout>
  );
}