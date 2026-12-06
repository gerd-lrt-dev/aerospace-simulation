import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import '../css/team.css';

export default function Team() {
  return (
    <Layout
      title="Team | Spaceflight Dynamics Framework"
      description="Meet the SDF core team and explore opportunities for open scientific and engineering collaboration.">

      <main className="teamContainer">

        <section className="teamIntro">

          <span className="teamProfileEyebrow">People behind SDF</span>
          <h1>Team</h1>

          <p>
            The <strong>Spaceflight Dynamics Framework (SDF)</strong> brings together
            aerospace engineering, software development and computational research
            in an independent open-source project.
          </p>

          <p>
            Our shared mission is to develop a transparent, extensible simulation
            environment for scientific investigations of spacecraft dynamics,
            numerical methods, guidance and control. The existing engineering
            foundation is being qualified through systematic verification, while
            scientific questions will increasingly shape future development.
          </p>

          <p>
            The core team coordinates development and technical review. We welcome
            contributions from researchers, engineers, students and software
            developers, including those who wish to participate in research
            without writing production code.
          </p>

        </section>

        <h2 className="teamSectionHeading">Core Team</h2>
        <section className="teamGrid" aria-label="Core team members">

          <Link to="/team/gerd" className="teamCard">

            <img
              src="/img/team/gerd.jpg"
              alt="Gerd Schendzielorz profile"
            />

            <h3>Gerd Schendzielorz</h3>

            <span className="alias">gerd-lrt-dev</span>

            <p className="role">
              Project Lead & Simulation Engineer
            </p>

            <p className="degree">
              M.Sc. Aerospace Engineering
            </p>

            <div className="contact">
              <span>Email:</span>

              <span className="teamCardEmail">info@aerospace-simulation.dev</span>
            </div>

            <ul>
              <li>Spacecraft dynamics simulation</li>
              <li>Guidance and control systems</li>
              <li>C++ simulation backend architecture</li>
              <li>Qt frontend and telemetry systems</li>
              <li>Propulsion and RCS modeling</li>
              <li>Research-oriented software architecture</li>
            </ul>

          </Link>

          <Link to="/team/janko" className="teamCard">

          <img
            src="/img/team/janko.jpeg"
            alt="Janko Kremer profile"
          />

          <h3>Janko Kremer</h3>

          <span className="alias">
            kremerjanko0-maker
          </span>

          <p className="role">
            Co-Project Lead & Software Developer
          </p>

          <p className="degree">
            B.Sc. Student in Business Informatics
          </p>

          <div className="contact">
            <span>Email:</span>

              <span className="teamCardEmail">info@aerospace-simulation.dev</span>
          </div>

          <ul>
            <li>Coordinate transformation systems</li>
            <li>Software architecture and backend development</li>
            <li>Web development and frontend integration</li>
            <li>Java and object-oriented software engineering</li>
            <li>Simulation framework implementation</li>
            <li>Open-source collaboration and tooling</li>
          </ul>

        </Link>

        </section>

        <p className="teamSharedContact">Project contact: <a href="mailto:info@aerospace-simulation.dev">info@aerospace-simulation.dev</a></p>

        <section className="teamRecruiting">

          <span className="teamProfileEyebrow">Open Science · Open Source</span>
          <h2>Scientific and Engineering Collaboration</h2>

          <p>
            Scientific research and software engineering are complementary
            contributions to SDF. Research proposals, mathematical model reviews,
            numerical investigations, scientific manuscripts and reproduction of
            results are as welcome as implementation, verification and documentation.
          </p>

          <p>
            Scientific contributors do not need to be members of the core
            development team. Contributions and scientific authorship should be
            credited according to the actual work performed on each investigation.
            Explore the research questions or get in touch to discuss an idea.
          </p>

          <div className="teamProfileLinks">
            <Link className="recruitButton" to="/recruiting">Explore Collaboration</Link>
            <Link className="teamProfileTextLink" to="/research/questions">Research Questions →</Link>
            <Link className="teamProfileTextLink" to="/research/reports">Scientific Reports →</Link>
          </div>

        </section>

      </main>
    </Layout>
  );
}