import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import '../../css/team.css';

const expertise = [
  { title: 'Spaceflight Dynamics', description: 'Rigid-body dynamics, reference frames, spacecraft propulsion and orbital mechanics.' },
  { title: 'Software Engineering', description: 'C++, Qt, Eigen, ROS and Linux, with an emphasis on modular simulation architecture.' },
  { title: 'Control Engineering', description: 'Feedback control, dynamic system modelling and model-based development.' },
  { title: 'Scientific Computing', description: 'Numerical integration, analytical reference cases, verification and reproducible simulation.' },
];

export default function GerdProfile() {
  const portrait = useBaseUrl('/img/team/gerd.jpg');

  return (
    <Layout
      title="Gerd Schendzielorz | SDF Team"
      description="Academic background, technical expertise and research vision of the founder and lead developer of the Spaceflight Dynamics Framework.">
      <main className="teamContainer teamProfile">
        <Link className="teamProfileBack" to="/team">← Back to Team</Link>

        <header className="teamProfileHero">
          <img className="teamProfilePortrait" src={portrait} alt="Gerd Schendzielorz" />
          <div>
            <span className="teamProfileEyebrow">Project leadership · Engineering</span>
            <h1>Gerd Schendzielorz</h1>
            <p className="teamProfileDegree">M.Sc. Aerospace Engineering</p>
            <p className="teamProfileRole">Founder &amp; Lead Developer — Spaceflight Dynamics Framework</p>
            <p>
              Aerospace engineer with a strong technical interest in spacecraft dynamics,
              numerical simulation, control systems and scientific software engineering.
            </p>
            <div className="teamProfileLinks">
              <a className="recruitButton" href="https://github.com/gerd-lrt-dev" target="_blank" rel="noopener noreferrer">GitHub Profile</a>
              <a className="teamProfileTextLink" href="mailto:info@aerospace-simulation.dev">Project contact</a>
            </div>
          </div>
        </header>

        <section className="teamProfileSection">
          <h2>About Me</h2>
          <p>
            My background combines aerospace engineering, software development and systems
            engineering. I founded SDF to establish an accessible, scientifically grounded
            simulation framework for spacecraft dynamics and flight analysis.
          </p>
          <p>
            My professional experience includes complex aerospace systems, technical project
            management and engineering-oriented software projects. SDF brings these
            perspectives together in an independent open-source development environment.
          </p>
        </section>

        <section className="teamProfileSection">
          <h2>Technical Expertise</h2>
          <div className="teamProfileGrid">
            {expertise.map((item, index) => (
              <article className="teamProfileSkill" key={item.title}>
                <span className="teamProfileIndex">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="teamProfileSection">
          <h2>Academic Background</h2>
          <div className="teamProfileAcademic">
            <span className="teamProfileYear">2023</span>
            <div>
              <h3>Master of Science — Aerospace Engineering</h3>
              <p>Selected academic engineering projects:</p>
              <ul>
                <li>Model-based control system development</li>
                <li>Autonomous small-scale vehicle systems using ROS and C++</li>
                <li>Control engineering for omnidirectional vehicles</li>
                <li>Motorsport control engineering as part of my master's thesis</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="teamProfileSection">
          <h2>My Role in SDF</h2>
          <ul className="teamProfileResponsibilities">
            <li><strong>Technical direction</strong><span>Software architecture, development roadmap and subsystem interfaces.</span></li>
            <li><strong>Mathematical modelling</strong><span>Physical models, equations of motion and consistent reference-frame conventions.</span></li>
            <li><strong>Core simulation development</strong><span>C++ backend, numerical propagation, propulsion and control systems.</span></li>
            <li><strong>Verification and quality assurance</strong><span>Independent reference cases, automated regression tests and engineering documentation.</span></li>
          </ul>
          <div className="teamProfileLinks">
            <Link className="teamProfileTextLink" to="/verification">Explore verification evidence →</Link>
          </div>
        </section>

        <section className="teamProfileSection teamProfileVision">
          <span className="teamProfileEyebrow">Looking ahead</span>
          <h2>Research Vision</h2>
          <p>
            My long-term objective is to develop SDF into an open scientific simulation
            environment in which research questions drive software development.
          </p>
          <p>
            By combining physically consistent mathematical models, reproducible verification
            and transparent numerical methods, SDF aims to enable independent research in
            spaceflight dynamics. Scientific reports will help connect research questions,
            simulation capabilities and reproducible results.
          </p>
          <p>
            I want SDF to provide a platform for engineers, researchers and students to
            investigate spacecraft dynamics, challenge assumptions and contribute to the
            further development of the framework.
          </p>
          <div className="teamProfileLinks">
            <Link className="teamProfileTextLink" to="/research">Explore the research programme →</Link>
            <Link className="teamProfileTextLink" to="/research/questions/sr01">First planned investigation (SR01) →</Link>
          </div>
        </section>

        <footer className="teamProfileDisclaimer">
          SDF is an independent, privately developed open-source project and is not affiliated
          with my employer.
        </footer>
      </main>
    </Layout>
  );
}
