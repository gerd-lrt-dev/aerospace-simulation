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
            Large language models (LLMs) are an integral part of the engineering
            workflow within the <strong>Spaceflight Dynamics Framework (SDF)</strong>.
            Alongside development environments, numerical libraries, version control
            and automated testing, they form part of our modern engineering toolset.
          </p>
          <p>
            SDF has grown into a substantial simulation framework with automated
            verification, extensive technical documentation and a dedicated website.
            To date, the vast majority of this work has been carried out by a single
            developer. AI-assisted workflows have helped sustain this pace of
            development by reducing repetitive work, accelerating technical
            exploration and supporting work across multiple engineering disciplines.
          </p>
        </section>

        <section className="aiSection" id="llm-usage">
          <h2>Where LLMs Are Used Today</h2>
          <p>
            The following areas describe how LLMs are currently integrated into
            the development and research preparation workflows of SDF.
          </p>
          <div className="aiPolicyGrid">
            {[
              ['01', 'Software Engineering & Implementation', 'Drafting and reviewing C++ and React code, exploring implementation alternatives, debugging, refactoring, and developing supporting scripts and tools.'],
              ['02', 'Architecture & System Design', 'Discussing subsystem responsibilities, interface boundaries, DTOs, runtime data flow and architectural alternatives.'],
              ['03', 'Mathematical Modelling', 'Discussing physical models, equations, coordinate transformations and control laws; exploring derivations, assumptions and numerical approaches.'],
              ['04', 'Numerical Analysis & Verification', 'Preparing analytical reference cases, test specifications, automated tests, numerical cross-checks and analysis scripts.'],
              ['05', 'Scientific Research Preparation', 'Formulating research questions and hypotheses, exploring candidate methodologies, identifying literature search directions and planning reproducible numerical investigations.'],
              ['06', 'Documentation & Website Development', 'Drafting and refining technical documentation, Doxygen comments, diagrams, report templates, website content and website implementation.'],
              ['07', 'Project Management & Collaboration', 'Structuring GitHub issues, milestones and work packages, preparing contributor onboarding and supporting technical communication and repository workflows.'],
            ].map(([number, title, description]) => (
              <article className="aiPolicyCard" key={number}>
                <span className="aiPolicyEyebrow">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p>
            These workflows include both conversational assistance and tool-assisted
            changes to project files and repositories. Engineering changes are reviewed
            and tested before acceptance; research-specific quality and disclosure
            requirements are defined below.
          </p>
        </section>

        <section className="aiSection" id="ai-toolchain">
          <h2>AI Toolchain &amp; Repository Integration</h2>
          <p>
            OpenAI ChatGPT is currently the primary LLM-based engineering tool used
            within SDF. The current workflow uses a ChatGPT Plus subscription, with
            GPT-6.2 and models from the GPT-5 and GPT-6 families used over the course
            of project development. Model selection can vary with the complexity
            and nature of the task.
          </p>
          <div className="aiPolicyGrid">
            <article className="aiPolicyCard">
              <span className="aiPolicyEyebrow">01 · LLM environment</span>
              <h3>ChatGPT</h3>
              <p>Interactive engineering collaboration, code and documentation review,
                mathematical discussions, numerical analysis and research preparation.</p>
            </article>
            <article className="aiPolicyCard">
              <span className="aiPolicyEyebrow">02 · Connected engineering workflow</span>
              <h3>GitHub Integration</h3>
              <p>ChatGPT is connected to the project repositories through an authorized
                GitHub integration. This enables direct inspection of source code and
                documentation, issue management, branch creation and committed changes
                within the granted permissions.</p>
            </article>
          </div>
          <p>The connected repositories include:</p>
          <ul>
            <li><a href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework">Spaceflight Dynamics Framework</a> — simulation software, mathematical implementation, verification and research documentation.</li>
            <li><a href="https://github.com/gerd-lrt-dev/aerospace-simulation">Aerospace Simulation Website</a> — project presentation, technical documentation and scientific research pages.</li>
          </ul>
          <p>
            This integration enables context-aware work on the actual project rather
            than relying exclusively on manually copied code snippets. Changes are
            traceable through Git history and subject to the project's review and
            acceptance workflow. The integration does not imply unrestricted access
            to local systems or autonomous deployment.
          </p>
          <p className="aiPolicyNote">The toolchain description reflects current project practice as of December 2026. Individual scientific reports identify material AI assistance and the models used where known.</p>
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
            <li>Collaboration and outreach graphics</li>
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

      </main>
    </Layout>
  );
}