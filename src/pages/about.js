import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import '../css/about.css';

const capabilityCards = [
  {
    kicker: 'SIMULATE',
    title: 'Spacecraft motion in 6DoF',
    text: 'Run translational and rotational spacecraft dynamics with propulsion, fuel, reference frames, and attitude propagation.',
  },
  {
    kicker: 'DEVELOP',
    title: 'Guidance and control',
    text: 'Build and test manual control, controllers, autopilot logic, and physically modeled main-engine and RCS actuation.',
  },
  {
    kicker: 'EXPERIMENT',
    title: 'Models and configurations',
    text: 'Define spacecraft in JSON, exchange subsystem models, and use the modular C++ architecture as an engineering testbed.',
  },
  {
    kicker: 'ANALYZE',
    title: 'Engineering telemetry',
    text: 'Inspect simulation state in the cockpit and export recorded telemetry to XML for validation and post-processing.',
  },
];

const audienceCards = [
  {
    title: 'Researchers, Students & Engineers',
    text: 'Formulate research questions, examine physical assumptions, study spacecraft motion and reproduce numerical experiments in an open environment.',
  },
  {
    title: 'GNC & Simulation Developers',
    text: 'Prototype controllers, spacecraft configurations, physical models, and verification scenarios in a transparent simulation stack.',
  },
  {
    title: 'Open-Source Contributors',
    text: 'Contribute software, mathematical analysis, research proposals, technical reviews, documentation or reproducibility work. Programming is not required for every contribution.',
  },
];

export default function About() {
  const aboutVideo = useBaseUrl('/img/About/3DDemo.mp4');
  const fallbackVideo = useBaseUrl('/img/simulation/3DDemo.mp4');

  return (
    <Layout
      title="About | Spaceflight Dynamics Framework"
      description="Discover SDF's scientific mission, research-driven roadmap, reproducible simulation methodology and open-source C++/Qt engineering foundation.">
      <main className="aboutPage">
        <section className="aboutHero">
          <div className="aboutHeroCopy">
            <span className="aboutEyebrow">OPEN-SOURCE · COMPUTATIONAL AEROSPACE RESEARCH</span>

            <h1>Engineering software for scientific discovery.</h1>
            <p className="aboutHeroLead">
              <strong>Spaceflight Dynamics Framework (SDF)</strong> is an open-source, research-driven C++/Qt
              simulation framework for the scientific investigation of spacecraft dynamics,
              numerical methods, guidance and control systems.
            </p>
            <p className="aboutHeroText">
              Our mission is to make computational aerospace research accessible,
              transparent and reproducible. Scientific questions guide the evolution of
              the framework, while explicit mathematical models and verified software
              provide the foundation for meaningful investigations.
            </p>

            <div className="aboutHeroActions">
              <Link className="button button--primary button--lg" to="/research">
                Explore Scientific Research
              </Link>
              <a
                className="button button--secondary button--lg"
                href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework"
                target="_blank"
                rel="noreferrer">
                View on GitHub
              </a>
            </div>

            <div className="aboutTechLine" aria-label="Core technologies and capabilities">
              <span>C++</span>
              <span>Qt</span>
              <span>6DoF</span>
              <span>GNC</span>
              <span>Telemetry</span>
              <span>Open Source</span>
            </div>
          </div>

          <div className="aboutHeroVisual">
            <video
              className="aboutHeroVideo"
              autoPlay
              muted
              loop
              playsInline
              controls
              poster={useBaseUrl('/img/simulation/Simulation_Beispiel3.png')}>
              <source src={aboutVideo} type="video/mp4" />
              <source src={fallbackVideo} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
            <p className="aboutVisualCaption">
              Lunar landing demonstration — the engineering origin of SDF and a practical application of its current simulation core.
            </p>
          </div>
        </section>

        <section className="aboutSection aboutWhySection">
          <div className="aboutSectionHeading">
            <span className="aboutSectionKicker">PROJECT EVOLUTION</span>
            <h2>From lunar landing to computational research.</h2>
          </div>
          <div className="aboutWhyGrid">
            <article>
              <span className="aboutWhyNumber">01</span>
              <h3>Engineering origins</h3>
              <p>SDF began as a lunar landing simulation, combining spacecraft motion,
                propulsion, guidance and control with an interactive cockpit.</p>
            </article>
            <article>
              <span className="aboutWhyNumber">02</span>
              <h3>A reusable simulation foundation</h3>
              <p>The project evolved into a modular six-degree-of-freedom framework with
                explicit reference frames, physical models, numerical propagation and
                systematic verification.</p>
            </article>
            <article>
              <span className="aboutWhyNumber">03</span>
              <h3>Research-driven development</h3>
              <p>The next strategic step is to use this engineering foundation to formulate
                and investigate scientific questions. Research needs will guide future
                capabilities rather than expanding the framework for its own sake.</p>
            </article>
          </div>
        </section>

        <section className="aboutSection aboutCenteredSection">
          <span className="aboutSectionKicker">SCIENTIFIC METHODOLOGY</span>
          <h2>From research question to reproducible evidence.</h2>
          <p className="aboutSectionLead">
            Scientific questions drive development. Mathematical models define the physical
            foundation. Verification establishes confidence in the implementation.
            Reproducible simulation provides the basis for scientific findings.
          </p>
          <div className="aboutCardGrid aboutCapabilityGrid">
            {[
              ['01 · QUESTION', 'Formulate & investigate', 'Define the research question, hypothesis, scope and measurable quantities before conducting experiments.', '/research/questions', 'Research questions'],
              ['02 · MODEL', 'Model & implement', 'Document equations, assumptions and numerical methods. Derive engineering work from the needs of the investigation.', '/docs', 'Mathematics'],
              ['03 · VERIFY', 'Establish confidence', 'Compare implementation behavior against analytical or independent reference cases. Distinguish verification from validation against physical observations.', '/verification', 'Verification'],
              ['04 · REPORT', 'Evaluate & publish', 'Analyze measured results, document limitations and preserve configurations, software versions and data needed for reproduction.', '/research/reports', 'Scientific reports'],
            ].map(([step, title, text, url, label]) => (
              <article className="aboutCard aboutCapabilityCard" key={step}>
                <span className="aboutCardKicker">{step}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to={url}>{label} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="aboutSection aboutCenteredSection">
          <span className="aboutSectionKicker">ENGINEERING CAPABILITIES</span>
          <h2>The technical foundation for scientific investigations</h2>
          <p className="aboutSectionLead">
            SDF is not a fixed lunar-landing demo. The lunar scenario is the current
            proving ground for a reusable spacecraft simulation architecture.
          </p>

          <div className="aboutCardGrid aboutCapabilityGrid">
            {capabilityCards.map((card) => (
              <article className="aboutCard aboutCapabilityCard" key={card.kicker}>
                <span className="aboutCardKicker">{card.kicker}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="aboutSection aboutWhySection">
          <div className="aboutSectionHeading">
            <span className="aboutSectionKicker">WHY SDF?</span>
            <h2>Make the simulation understandable, not just executable.</h2>
          </div>

          <div className="aboutWhyGrid">
            <article>
              <span className="aboutWhyNumber">01</span>
              <h3>Physics you can inspect</h3>
              <p>
                Dynamics, propulsion, coordinate systems, control, numerical integration,
                and telemetry are explicit software components rather than a black box.
              </p>
            </article>
            <article>
              <span className="aboutWhyNumber">02</span>
              <h3>Built for experimentation</h3>
              <p>
                Spacecraft configurations and simulation subsystems are separated so the
                framework can evolve with new models, controllers, scenarios, and research questions.
              </p>
            </article>
            <article>
              <span className="aboutWhyNumber">03</span>
              <h3>Engineering data, not just visuals</h3>
              <p>
                The cockpit is one consumer of the simulation. Recorded telemetry and XML
                export make the same simulation useful for verification and post-processing.
              </p>
            </article>
          </div>
        </section>

        <section className="aboutSection">
          <div className="aboutSectionHeading aboutCenteredHeading">
            <span className="aboutSectionKicker">SEE IT IN CONTEXT</span>
            <h2>One framework, several engineering viewpoints</h2>
          </div>

          <div className="aboutFeatureRows">
            <article className="aboutFeatureRow">
              <div className="aboutFeatureVisual aboutFeatureVisual--dynamics">
                <span>6DoF</span>
              </div>
              <div className="aboutFeatureCopy">
                <span className="aboutCardKicker">SPACECRAFT DYNAMICS</span>
                <h3>Translation, rotation, attitude, and frames</h3>
                <p>
                  Propagate a rigid-body spacecraft state while keeping inertial, lunar-fixed,
                  landing-site-relative, orbital, and body-frame representations available to
                  the subsystems that need them.
                </p>
                <Link to="/simulation/architecture">Explore the architecture →</Link>
              </div>
            </article>

            <article className="aboutFeatureRow aboutFeatureRow--reverse">
              <div className="aboutFeatureVisual aboutFeatureVisual--control">
                <span>GNC</span>
              </div>
              <div className="aboutFeatureCopy">
                <span className="aboutCardKicker">GUIDANCE & CONTROL</span>
                <h3>From command to physical response</h3>
                <p>
                  Manual commands, automated control, main-engine thrust, and RCS actuation
                  interact with the same physics core rather than bypassing the vehicle model.
                </p>
                <Link to="/simulation/data-flow">Follow the runtime data flow →</Link>
              </div>
            </article>

            <article className="aboutFeatureRow">
              <div className="aboutFeatureVisual aboutFeatureVisual--telemetry">
                <span>XML</span>
              </div>
              <div className="aboutFeatureCopy">
                <span className="aboutCardKicker">TELEMETRY & ANALYSIS</span>
                <h3>Turn a simulation run into inspectable data</h3>
                <p>
                  Runtime telemetry feeds the Qt cockpit and can be recorded and exported
                  for later analysis, debugging, and systematic verification work.
                </p>
                <Link to="/simulation">See the simulation frontend →</Link>
              </div>
            </article>
          </div>
        </section>

        <section className="aboutSection aboutAudienceSection">
          <div className="aboutSectionHeading aboutCenteredHeading">
            <span className="aboutSectionKicker">WHO IS IT FOR?</span>
            <h2>For researchers, engineers and open-source contributors</h2>
          </div>

          <div className="aboutCardGrid aboutAudienceGrid">
            {audienceCards.map((card) => (
              <article className="aboutCard" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="aboutStatusSection">
          <div>
            <span className="aboutSectionKicker">SDF TODAY</span>
            <h2>Pre-release, with the 6DoF core in place.</h2>
            <p>
              Development is currently focused on release readiness and systematic
              verification of the simulation core before the first lightweight public release.
            </p>
          </div>

          <dl className="aboutStatusGrid">
            <div>
              <dt>Status</dt>
              <dd>Pre-release development</dd>
            </div>
            <div>
              <dt>Core</dt>
              <dd>6DoF spacecraft dynamics</dd>
            </div>
            <div>
              <dt>Current focus</dt>
              <dd>Verification & release readiness</dd>
            </div>
            <div>
              <dt>Project model</dt>
              <dd>Open-source C++ / Qt</dd>
            </div>
          </dl>
        </section>

        <section className="aboutSection aboutCenteredSection">
          <span className="aboutSectionKicker">RESEARCH ROADMAP</span>
          <h2>Qualify the foundation. Expand through research.</h2>
          <p className="aboutSectionLead">Our initial scientific focus is nonlinear spacecraft dynamics in multi-body gravitational environments. The following stages describe the intended strategic direction, not a claim that planned capabilities or releases are already available.</p>
          <div className="aboutCardGrid aboutCapabilityGrid">
            <article className="aboutCard aboutCapabilityCard">
              <span className="aboutCardKicker">v0.1 · CURRENT</span>
              <h3>SDF Light</h3>
              <p>Qualify the existing 6DoF simulation core through systematic verification and release acceptance. Prepare the first scientific investigation as a bridge to future development.</p>
            </article>
            <article className="aboutCard aboutCapabilityCard">
              <span className="aboutCardKicker">v0.2 · PLANNED</span>
              <h3>Numerical integration &amp; first report</h3>
              <p>Introduce RK4 integration, extend verification and prepare the initial Scientific Report (SR01), using the existing numerical baseline to inform further development.</p>
            </article>
            <article className="aboutCard aboutCapabilityCard">
              <span className="aboutCardKicker">v1.0 · STRATEGIC TARGET</span>
              <h3>Multi-Body Dynamics Foundation</h3>
              <p>Establish generalized gravitational dynamics, initially demonstrated in the Earth–Moon–spacecraft system. This milestone provides the mathematical and computational foundation for multi-body research.</p>
            </article>
            <article className="aboutCard aboutCapabilityCard">
              <span className="aboutCardKicker">v1.x · RESEARCH-DRIVEN</span>
              <h3>Nonlinear spacecraft dynamics</h3>
              <p>Extend the framework for nonlinear dynamics, stability analysis and higher-fidelity models according to scientific need rather than feature count.</p>
            </article>
          </div>
        </section>

        <section className="aboutSection aboutWhySection">
          <div className="aboutSectionHeading">
            <span className="aboutSectionKicker">OPEN SCIENCE</span>
            <h2>Transparent methods. Reproducible findings. Open collaboration.</h2>
          </div>
          <div className="aboutWhyGrid">
            <article>
              <span className="aboutWhyNumber">01</span>
              <h3>Traceability</h3>
              <p>Research questions, model assumptions, implementation decisions and verification evidence should be linked and publicly inspectable.</p>
            </article>
            <article>
              <span className="aboutWhyNumber">02</span>
              <h3>Reproducibility and scientific integrity</h3>
              <p>Reports should identify their software version, methods, configurations, datasets and limitations. Hypotheses must remain distinct from measured findings, and internal review must not be presented as external peer review.</p>
            </article>
            <article>
              <span className="aboutWhyNumber">03</span>
              <h3>Collaboration beyond code</h3>
              <p>Scientific proposals, model reviews and reproduction of results are welcome alongside software contributions. <Link to="/recruiting">Explore collaboration opportunities →</Link></p>
            </article>
          </div>
        </section>

        <section className="aboutExploreSection">
          <h2>Explore the research and its engineering foundation.</h2>
          <p>Follow a scientific question or examine the models and implementation behind it.</p>
          <div className="aboutExploreLinks">
            <Link to="/research">Research</Link>
            <Link to="/research/reports">Scientific Reports</Link>
            <Link to="/verification">Verification</Link>
            <Link to="/simulation">Simulation</Link>
            <Link to="/simulation/architecture">Architecture</Link>
            <Link to="/simulation/data-flow">Runtime Data Flow</Link>
            <Link to="/docs">Mathematics</Link>
            <a
              href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework"
              target="_blank"
              rel="noreferrer">
              GitHub
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
