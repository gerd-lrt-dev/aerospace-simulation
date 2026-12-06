import React from 'react';

import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

import '../css/recruiting.css';

export default function Recruiting() {
return ( <Layout
   title="Collaborate | Spaceflight Dynamics Framework"
   description="Contribute scientific research, numerical experiments, mathematical models and open-source engineering to the Spaceflight Dynamics Framework">

  <main className="recruitingContainer">

    <div className="recruitEyebrow">OPEN SCIENCE · OPEN-SOURCE ENGINEERING</div>
    <h1>Collaborate</h1>

    <section className="recruitIntro">

      <div className="recruitIntroText">

        <p>
          <strong>Spaceflight Dynamics Framework (SDF)</strong> brings scientific
          curiosity and open-source engineering together. Our goal is to
          investigate spacecraft dynamics through transparent mathematical
          models, verified software and reproducible numerical experiments.
        </p>

        <p>
          We welcome researchers, students, engineers and software developers
          who want to formulate questions, challenge assumptions, reproduce
          findings or extend the simulation capabilities needed for research.
        </p>

        <p>
          Scientific and engineering contributions are equally valuable.
          You do not need to be a C++ developer to contribute to SDF.
        </p>

      </div>

      <div className="recruitIntroImage">

        <img
          src="/img/recruiting/join.png"
          alt="Join the SDF mission"
        />

        <p className="imageCredit">
          Image generated with AI
        </p>

      </div>

    </section>

    <section className="recruitSection">

      <h2>Two Ways to Contribute</h2>
      <p>Choose the area that matches your interests and expertise. Both paths support the same research-driven development process.</p>
      <div className="recruitPaths">
        <article className="recruitPath">
          <span className="recruitEyebrow">01 · Scientific contributions</span>
          <h3>Investigate and question</h3>
          <ul>
            <li>Formulate research questions and hypotheses</li>
            <li>Review mathematical and physical models</li>
            <li>Conduct literature research and numerical experiments</li>
            <li>Analyze simulation data and numerical errors</li>
            <li>Draft and review scientific reports</li>
            <li>Reproduce results and document limitations</li>
          </ul>
          <p>Programming is not a prerequisite for every scientific contribution.</p>
          <Link className="contactButton" to="/research/questions">Explore Research Questions</Link>
        </article>
        <article className="recruitPath">
          <span className="recruitEyebrow">02 · Engineering contributions</span>
          <h3>Build and verify</h3>
          <ul>
            <li>C++ simulation backend and modular architecture</li>
            <li>Spacecraft dynamics, propulsion and GNC</li>
            <li>Numerical integration and optimization</li>
            <li>Automated verification and reference cases</li>
            <li>Qt frontend, telemetry and research-data workflows</li>
            <li>ROS2 interfaces, documentation and tooling</li>
          </ul>
          <p>Small, isolated tasks and technical reviews are welcome alongside larger implementations.</p>
          <a className="contactButton" href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/issues">Explore GitHub Issues</a>
        </article>
      </div>
    </section>

    <section className="recruitSection">
      <h2>Installation and Getting Started</h2>
      <p>
        Setting up SDF from source can be challenging, especially if you are
        unfamiliar with C++ development environments, Qt, CMake or platform-specific
        dependencies. The installation process is not yet a simple one-click setup.
        Please do not let this discourage you from contributing.
      </p>
      <ul>
        <li><a href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/blob/main/docs/Windows_Installation_Instruction.md">Windows 11 — Installation Guide</a></li>
        <li><a href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/blob/main/docs/installation_guideline_ubuntu.md">Linux (Ubuntu) — Installation Guide</a></li>
        <li>macOS — a dedicated installation guide is not currently available in the repository. Contact the SDF team for setup assistance.</li>
      </ul>
      <div className="recruitPath">
        <h3>Need help with your setup?</h3>
        <p>
          We are happy to assist contributors with the installation, dependency configuration,
          build errors and initial project setup on Windows, Linux or macOS.
          If you encounter difficulties, please get in touch with your operating
          system and any relevant error messages.
        </p>
        <p>You do not need a local installation to propose research questions, review models or contribute to scientific discussions.</p>
        <a className="contactButton" href="mailto:info@aerospace-simulation.dev?subject=SDF%20installation%20support">Request Installation Support</a>
      </div>
    </section>

    <section className="recruitSection">
      <h2>Scientific Contribution Workflow</h2>
      <p>Scientific questions guide the evolution of SDF. A proposed investigation should identify a clear objective, relevant physical assumptions, a methodology and measurable outcomes.</p>
      <ol>
        <li>Explore existing research questions or formulate a new proposal.</li>
        <li>Discuss the hypothesis, scope, references and proposed methodology with the project team.</li>
        <li>Agree on a scientific research issue (SR) and identify any required engineering or verification tasks.</li>
        <li>Conduct the investigation and preserve configurations, software versions, raw data and analysis methods.</li>
        <li>Document results, uncertainties and limitations in a scientific report and submit it for technical review.</li>
        <li>Publish the reviewed report and available reproducibility material.</li>
      </ol>
      <p>Contributors without a development background can start by contacting the team or commenting on the relevant research issue. The dedicated <Link to="/research/discussions">scientific discussion area</Link> is planned and is not yet an active forum.</p>
      <p>Authorship and contributor credit should reflect actual contributions and be agreed with the participating authors. Internal technical review is not external scientific peer review.</p>
      <Link to="/research/reports">Explore the Scientific Report Library →</Link>
    </section>

    <section className="recruitSection">

      <h2>Issue-Based Development</h2>

      <p>
        SDF follows an <strong>issue-based development process</strong>.
        Scientific investigations and their derived implementation, verification,
        bugfix, architecture and major documentation tasks should be associated
        with GitHub Issues before work begins.
      </p>

      <p>
        This keeps technical decisions traceable, makes the development
        roadmap transparent, and allows contributors to understand why a
        change exists before examining the implementation itself.
      </p>

      <p>
        Open development tasks and discussions can be found directly in the
        project&apos;s GitHub Issue tracker:
      </p>

      <div className="buttonCenter">
        <a
          href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/issues"
          className="contactButton"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore GitHub Issues
        </a>
      </div>

      <p>
        Contributors interested in getting started should particularly look
        for issues labeled <strong>Help Wanted</strong> or <strong>Good First Issue</strong>.
      </p>

      <ul>
        <li>
          <strong>Help Wanted:</strong> Tasks where technical discussion,
          implementation support, testing, review, or engineering expertise
          is actively welcome.
        </li>

        <li>
          <strong>Good First Issue:</strong> Smaller or well-isolated tasks
          suitable for learning the codebase and contribution workflow.
        </li>
      </ul>

    </section>

    <section className="recruitSection">

      <h2>Understanding SDF Issue IDs</h2>

      <p>
        SDF uses a lightweight issue-key convention to make the purpose of
        development tasks immediately visible. An issue identifier consists
        of a category prefix followed by a sequential number.
      </p>

      <p>
        For example, an issue named <strong>D23 - Basic RCS Model</strong>{' '}
        identifies the task as a developer-oriented implementation issue.
        The same identifier is then reused in branches and commit messages.
      </p>

      <ul>
        <li>
          <strong>SR — Scientific Research:</strong> Research questions, hypotheses,
          computational investigations and scientific reports. Related engineering
          and verification tasks retain their own identifiers.
        </li>

        <li>
          <strong>D — Developer Task:</strong> Implementation work, code
          changes, or smaller technical features
        </li>

        <li>
          <strong>M — Mathematical Model:</strong> Equations, physics models,
          guidance laws, controller formulations, or optimization models
        </li>

        <li>
          <strong>A — Architecture:</strong> Interfaces, subsystem boundaries,
          structural changes, or major refactoring
        </li>

        <li>
          <strong>W — Website / Documentation:</strong> Technical
          documentation, diagrams, mathematical documentation, or website work
        </li>

        <li>
          <strong>P — Project Management:</strong> Milestones, roadmap,
          repository organization, or planning activities
        </li>

        <li>
          <strong>F — Feature Proposal:</strong> Larger functional extensions
          or new framework capabilities
        </li>

        <li>
          <strong>B — Bugfix:</strong> Incorrect behavior, defects, or runtime
          errors
        </li>

        <li>
          <strong>R — Refactoring:</strong> Internal restructuring without an
          intended functional change
        </li>

        <li>
          <strong>T — Tests / Validation:</strong> Verification, validation,
          analytical comparison, or simulation testing
        </li>
      </ul>

      <p>
        The identifier remains visible throughout the development history.
        A typical development flow may therefore look like:
      </p>

      <ul>
        <li><strong>Issue:</strong> D23 - Basic RCS Model</li>
        <li><strong>Branch:</strong> feature/D23-Basic-RCS-Model</li>
        <li><strong>Commit:</strong> D23 - Implement RCS actuator dynamics</li>
      </ul>

      <p>
        Development should take place on an issue-specific branch and the
        resulting Pull Request should reference the corresponding issue.
        This keeps implementation, discussion, review, and project history
        connected.
      </p>

    </section>

    <section className="recruitSection">

      <h2>Engineering Contribution Workflow</h2>

      <p>
        The typical contribution workflow is intentionally lightweight:
      </p>

      <ol>
        <li>Find an existing GitHub Issue or create a new one.</li>
        <li>Discuss the intended change where appropriate.</li>
        <li>Fork or clone the repository.</li>
        <li>Create an issue-specific feature branch.</li>
        <li>Implement and document the change.</li>
        <li>Commit using the corresponding issue identifier.</li>
        <li>Submit a Pull Request referencing the issue.</li>
      </ol>

      <p>
        Engineering implementation generally assumes basic familiarity with
        Git and GitHub workflows. Contributors do not need to be experts,
        and support with repository setup, architecture orientation, or the
        contribution process is welcome.
      </p>

      <p>
        The complete engineering and contribution guidelines are maintained
        in the repository documentation.
      </p>

      <div className="buttonCenter">
        <a
          href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/blob/main/docs/contributing.md"
          className="contactButton"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read Contribution Guidelines
        </a>
      </div>

    </section>

    <section className="recruitSection">

      <h2>Current Development Direction</h2>
      <p>
        SDF is preparing M02 / v0.1 (SDF Light), with the 6DoF core completed
        and release verification and acceptance in progress. The planned first
        investigation, <Link to="/research/questions/sr01">SR01 — Numerical Energy Conservation in Lunar Orbit Propagation</Link>,
        connects the existing Euler-based baseline to future numerical integration work.
      </p>
      <p>
        SDF Light v0.2 is planned to introduce RK4 integration, extended
        verification and an initial Scientific Report. The subsequent SDF v1.0
        milestone, Multi-Body Dynamics Foundation, establishes generalized
        gravitational dynamics, initially demonstrated in the Earth–Moon–spacecraft
        system. Future development will be guided by scientific need.
      </p>
      <p>
        We welcome scientific exchange and academic collaboration on orbital
        stability, gravitational perturbations, numerical accuracy, trajectory
        sensitivity and coupled spacecraft dynamics. These are planned research
        directions, not claims of currently implemented capabilities.
      </p>
      <p>Explore the <Link to="/research#research-direction">scientific research direction</Link>{' '}
        and <Link to="/verification">verification evidence</Link> for further context.</p>

    </section>

    <section className="recruitSection">

      <h2>Scientific and Engineering Standards</h2>

      <p>
        Contributions should preserve the core design principles of the
        framework. In particular, SDF favors modular and interface-driven
        implementations, explicit physical assumptions, clear subsystem
        boundaries, and reproducible simulation behavior.
      </p>

      <ul>
        <li>Physical quantities should use SI units.</li>
        <li>Distinguish hypotheses, analytical expectations and measured simulation results.</li>
        <li>Document references, configurations, software versions, data and analysis methods.</li>
        <li>Report limitations and negative findings; never fabricate data or citations.</li>
        <li>Distinguish implementation verification from validation against physical observations.</li>
        <li>Public APIs and important functions should include Doxygen documentation.</li>
        <li>Mathematical models should document equations, variables, assumptions, and limitations.</li>
        <li>Frontend components should not depend directly on backend implementation details.</li>
        <li>Simulation data exposed externally should use explicit telemetry structures.</li>
        <li>Architecture and mathematical documentation should be updated when major models or interfaces change.</li>
      </ul>

      <p>
        Scientific consistency and maintainability should take priority over
        implementation convenience.
      </p>

    </section>

    <section className="recruitSection">

      <h2>Expectations</h2>

      <p>
        SDF is not a pressure-driven production project. There are no strict
        deadlines or mandatory contribution quotas. What matters most is
        constructive collaboration, curiosity, technical interest, and the
        motivation to explore engineering concepts together.
      </p>

      <p>
        Small contributions, isolated experiments, technical discussions,
        documentation improvements, validation work, and gradual involvement
        are completely welcome.
      </p>

    </section>

    <section className="recruitSection">

      <h2>Who is this for?</h2>

      <p>
        The project is suitable for students, engineers, software developers,
        researchers, and technically curious contributors interested in
        simulation, spacecraft dynamics, control systems, telemetry workflows,
        numerical methods, aerospace software engineering, or modular system
        architecture.
      </p>

      <p>
        Formal aerospace experience is not a prerequisite. Motivation,
        curiosity, technical rigor, and openness to learning are valued more
        than a specific professional background.
      </p>

    </section>

    <section className="recruitContact">

      <h2>Get in Touch</h2>

      <p>
        Interested in contributing, discussing an idea, reviewing a model,
        or simply following the project? Explore research questions and open issues,
        or get in touch directly. The dedicated scientific forum will follow in a later phase.
      </p>

      <a
        href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/issues"
        className="contactButton"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Open Issues
      </a>

      <Link to="/research/questions" className="contactButton">
        View Research Questions
      </Link>

      <a
        href="mailto:info@aerospace-simulation.dev"
        className="contactButton"
      >
        info@aerospace-simulation.dev
      </a>

    </section>

  </main>
</Layout>

);
}
