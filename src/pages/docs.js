import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import '../css/mathematics.css';

export default function Mathematics() {
  return (
    <Layout
      title="Spaceflight Dynamics Framework – Mathematics"
      description="Overview of the mathematical models, propulsion systems, control algorithms, and spacecraft dynamics formulations used within the Spaceflight Dynamics Framework"
    >
      <main className="mathContainer">

        <h1>Mathematics of Spaceflight Dynamics Framework</h1>

        <section className="mathIntro">

          <p>
            This section provides an overview of the mathematical models and
            engineering formulations used throughout the{' '}
            <strong>Spaceflight Dynamics Framework (SDF)</strong>.
          </p>

          <p>
            Mathematical models provide the physical and numerical foundation for
            scientific investigations in SDF. Explicit equations, reference frames,
            units, assumptions and limitations make it possible to connect a research
            question to the implemented six-degree-of-freedom simulation and interpret
            its results within the applicable model scope.
          </p>

          <p>
            The current mathematical scope covers translational and rotational
            spacecraft dynamics, quaternion attitude propagation, propulsion and
            RCS actuator behavior, control allocation, closed-loop attitude
            stabilization, landing control, coordinate transformations, and
            numerical state propagation.
          </p>

          <p>
            The content is divided into several focused topics:
          </p>

          <div className="mathLinks">

            <a className="mathButton" href="/mathematics/physics">
              <div className="mathTitle">Motion Calculations</div>
              <div className="mathDesc">
                Equations of motion, vector-based force aggregation,
                numerical integration, and spacecraft dynamics
              </div>
            </a>

            <Link className="mathButton" to="/mathematics/surface-contact">
              <div className="mathTitle">Surface Contact Dynamics</div>
              <div className="mathDesc">Impact, lunar rotation, support forces, lift-off and accelerometer response</div>
            </Link>

            <a className="mathButton" href="/mathematics/rotationalDynamics">
              <div className="mathTitle">Rotational Dynamics</div>
              <div className="mathDesc">
                Rigid-body rotation, torque and attitude propagation
              </div>
            </a>

            <a className="mathButton" href="/mathematics/thrust">
              <div className="mathTitle">Thrust Model</div>
              <div className="mathDesc">
                Main engine thrust generation, response dynamics,
                fuel consumption, and propulsion force modeling
              </div>
            </a>

            <a className="mathButton" href="/mathematics/RCSBasicModel">
              <div className="mathTitle">Reaction Control System</div>
              <div className="mathDesc">
                Binary thruster dynamics, actuator delay,
                first-order response behavior, and RCS propulsion modeling
              </div>
            </a>

            <a className="mathButton" href="/mathematics/RCSControlAllocation">
              <div className="mathTitle">RCS Control Allocation</div>
              <div className="mathDesc">
                Geometry-based allocation of translational and rotational RCS
                commands to individual spacecraft thrusters
              </div>
            </a>

            <a className="mathButton" href="/mathematics/quaternionAttitudeController">
              <div className="mathTitle">Quaternion Attitude Controller</div>
              <div className="mathDesc">
                Quaternion attitude error, angular-rate damping, attitude hold,
                and hysteresis for discrete RCS stabilization
              </div>
            </a>

            <a className="mathButton" href="/mathematics/impact">
              <div className="mathTitle">Impact & Structural Integrity</div>
              <div className="mathDesc">
                Landing loads, impact velocity evaluation,
                crash conditions, and integrity assessment
              </div>
            </a>

            <a className="mathButton" href="/mathematics/adaptiveDescentController">
              <div className="mathTitle">Adaptive Descent Controller</div>
              <div className="mathDesc">
                Energy-based guidance, brake-ratio logic,
                adaptive control behavior, and descent stabilization
              </div>
            </a>

            <a className="mathButton" href="/mathematics/coordinateTransformation">
              <div className="mathTitle">Coordinate Frames & Transformation</div>
              <div className="mathDesc">
                Coordinates used and coordinate transformations
              </div>
            </a>

          </div>

          <p className="note">
            The subpages document equations, model assumptions, diagrams and engineering
            rationale for the corresponding subsystems, with verification references
            where available.
          </p>

          <p className="note">
            Mathematical documentation, <Link to="/verification">verification evidence</Link>{' '}
            and <Link to="/research/questions">scientific research questions</Link> serve
            complementary purposes. Research reports should identify the models used,
            justify their assumptions and distinguish mathematical expectations from
            measured simulation findings. Planned model extensions are not assumed to
            be available in the current implementation.
          </p>

        </section>

      </main>
    </Layout>
  );
}
