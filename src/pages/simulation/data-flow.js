import useBrokenLinks from '@docusaurus/useBrokenLinks';
import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import '../../css/data-flow.css';

function FlowBlock({ children }) {
  return <pre className="flowBlock"><code>{children}</code></pre>;
}

function LayerLegend() {
  return (
    <div className="layerLegend" aria-label="Architecture layer legend">
      <span className="layerLegendItem"><span className="layerLegendSwatch layerLegendFrontend" />Frontend</span>
      <span className="layerLegendItem"><span className="layerLegendSwatch layerLegendInterface" />Interface Layer</span>
      <span className="layerLegendItem"><span className="layerLegendSwatch layerLegendBackend" />Backend</span>
    </div>
  );
}

export default function RuntimeDataFlow() {
  useBrokenLinks().collectAnchor('propagation');
  return (
    <Layout
      title="Runtime Data Flow | Spaceflight Dynamics Framework"
      description="Runtime data paths, state ownership, frame resolution, command timing, telemetry recording, and XML export in the Spaceflight Dynamics Framework">

      <main className="dataFlowContainer">
        <h1>SDF Runtime Data Flow</h1>

        <p className="dataFlowLead">
          This page complements the <Link to="/simulation/architecture">system architecture overview</Link>.
          The architecture page explains which subsystems exist and how responsibilities are separated;
          this page focuses on how configuration, commands, forces, state, reference frames, telemetry,
          and recorded simulation data move through the running application.
        </p>

        <p>
          For scientific investigations, this runtime view helps establish the provenance
          of recorded quantities: which state is authoritative, when derived values are
          computed, how commands affect propagation and how telemetry is exported.
          Understanding these relationships supports reproducible analysis of simulation results.
        </p>

        <div className="flowNote">
          <strong>Core rule:</strong> the configured initial state may be expressed in ENU or MCI,
          but after one-time initialization the authoritative translational runtime state is propagated in MCI.
          MCMF, MSC, ENU, LVLH, and SBF representations are derived from that runtime state.
        </div>

        <nav className="dataFlowNav" aria-label="Runtime data flow sections">
          <a href="#initialization">Initialization</a>
          <a href="#control">Control</a>
          <a href="#forces">Forces</a>
          <a href="#propagation">Propagation</a>
          <a href="#frames">Frames</a>
          <a href="#telemetry">Telemetry</a>
          <a href="#recording">Recording & XML</a>
          <a href="#lifecycle">Lifecycle</a>
          <a href="#ownership">Ownership</a>
          <a href="#reproducibility">Reproducibility</a>
        </nav>

        <section id="initialization" className="flowSection">
          <h2>1. Configuration to Authoritative Runtime State</h2>

          <p>
            Spacecraft configuration describes how the initial position and velocity are expressed.
            It does not define the runtime propagation frame. Current SDF supports two consistent
            initialization modes: ENU/ENU and MCI/MCI. Mixed position and velocity frame combinations
            are rejected by the configuration reader.
          </p>

          <FlowBlock>{`JSON spacecraft configuration
        ↓
jsonConfigReader
        ↓
customSpacecraft + MissionContext
        ↓
Mission-frame initialization
        ↓
Configured initial-state resolution
        ↓
Authoritative StateVector
(MCI position + MCI velocity)`}</FlowBlock>

          <div className="flowGrid">
            <div className="flowCard">
              <h3>Landing-site-relative ENU</h3>
              <FlowBlock>{`Landing Site (MSC)
        ↓
MCMF landing-site state
        ↓
Landing-site ENU frame
        ↓
Configured ENU state
        ↓
ENU → MCMF → MCI
        ↓
StateVector`}</FlowBlock>
              <p>
                ENU is an input and mission/navigation representation. It is resolved once during initialization.
              </p>
            </div>

            <div className="flowCard">
              <h3>Direct MCI</h3>
              <FlowBlock>{`Configured MCI state
        ↓
Direct assignment
        ↓
StateVector`}</FlowBlock>
              <p>
                Direct MCI initialization remains available for orbital, low-level, analytical, and verification scenarios.
              </p>
            </div>
          </div>
        </section>

        <section id="control" className="flowSection">
          <h2>2. Control Input to Actuation</h2>

          <p>
            Frontend input and automated control produce commands, not forces. The propulsion subsystem owns
            conversion from those commands into main-engine and RCS actuator states. Main-engine automation,
            translational RCS control, and rotational RCS control are resolved as separate command channels.
          </p>

          <LayerLegend />

          <div className="layerFlow">
            <div className="archLayer archLayerFrontend">
              <div className="archLayerLabel">Frontend</div>
              <FlowBlock>{`Manual RCS axes ─→ inputmapper ─────┐
                                      │
Kill Rotation / Stabilize buttons ────┤
Main-engine / autopilot controls ─────┘
                                      ↓
                               FlightCommandDTO
                                      ↓
                                 cockpitPage
                                      ↓
                              SimulationWorker`}</FlowBlock>
            </div>

            <div className="layerBoundaryArrow" aria-hidden="true">↓</div>

            <div className="archLayer archLayerInterface">
              <div className="archLayerLabel">Interface Layer</div>
              <FlowBlock>{`TelemetryMapper
      ↓
ControlCommand
  ├─ mainEngine
  ├─ translation
  ├─ rotation
  ├─ autopilotActive
  ├─ killRotation
  └─ stabilize`}</FlowBlock>
            </div>

            <div className="layerBoundaryArrow" aria-hidden="true">↓</div>

            <div className="archLayer archLayerBackend">
              <div className="archLayerLabel">Backend</div>
              <FlowBlock>{`User ControlCommand
        ↓
InputArbiter
  ├─ main-engine authority
  ├─ translation remains manual
  └─ rotation authority
        ↑
        │
simcontrol::runAutopilot(dt)
  ├─ AdaptiveDescentController
  │      ↓
  │   auto main-engine command
  │
  └─ AttitudeController
         ├─ Kill Rotation
         └─ Stabilize
              ↓
        auto rotation command
              ↓
InputArbiter::chooseCommand()
        ↓
simcontrol::processCommands()
        ↓
Main engine + RCS target commands
        ↓
Thrust / RCSControlAllocator`}</FlowBlock>
            </div>
          </div>

          <p>
            The visual grouping marks the application boundaries explicitly: UI input and worker scheduling remain in
            the frontend/application layer, <code>TelemetryMapper</code> and the DTO/domain-command translation form
            the interface boundary, and arbitration, automatic control, simulation orchestration, and propulsion are
            backend responsibilities.
          </p>

          <h3>Rotational-control authority</h3>

          <p>
            Manual rotational input is used while neither automatic attitude mode is active. When
            <code>killRotation</code> or <code>stabilize</code> is active, <code>InputArbiter</code> replaces only the
            rotational channel with the command generated by <code>AttitudeController</code>. Translational RCS input
            remains manual, and main-engine automation remains independently controlled by the autopilot flag.
          </p>

          <FlowBlock>{`Neither attitude mode active:
user rotation ─────────────────────────────→ active rotation

Kill Rotation active:
SBF angular velocity
        ↓
AttitudeController::killRotation()
        ↓
autoCmd.rotation ──────────────────────────→ active rotation

Stabilize active:
IB attitude + SBF angular velocity
        ↓
AttitudeController::stabilize()
  ├─ capture target attitude on activation
  ├─ quaternion attitude-error feedback
  ├─ angular-rate damping
  └─ hysteresis state
        ↓
autoCmd.rotation ──────────────────────────→ active rotation`}</FlowBlock>

          <h3>Backend step order</h3>

          <p>
            The automatic-control command is evaluated from the current spacecraft state before actuation targets are
            applied and before the physical state advances. The resulting telemetry snapshot is generated only after
            the completed spacecraft update.
          </p>

          <FlowBlock>{`Frontend command transfer
        ↓
simcontrol::runSimulation(dt)
        ↓
runAutopilot(currentState, dt)
  ├─ descent-control calculation
  └─ attitude-control calculation
        ↓
processCommands()
  └─ InputArbiter::chooseCommand()
        ↓
set target main-engine / RCS commands
        ↓
spacecraft::updateStep(dt)
        ↓
getFullSimulationData()
        ↓
append active attitude-mode flags
        ↓
TelemetryMapper → TelemetryDTO
        ↓
append telemetry history
        ↓
emit stateUpdated(...)`}</FlowBlock>
        </section>

        <section id="forces" className="flowSection">
          <h2>3. Propulsion Force Generation to Physics</h2>

          <p>
            Main-engine and RCS models generate forces and torques in the spacecraft body frame. The Thrust
            orchestrator aggregates those outputs before the translational force vector is transformed into MCI.
          </p>

          <FlowBlock>{`Main Engine + RCS
        ↓
Thrust Orchestrator
(SBF forces + torques)
        ↓
Current spacecraft attitude
        ↓
SBF → MCI force transform
        ↓
computeExternalForces(mass)
        ↓
Gravity + thrust + support reaction (when bound)
        ↓
physics::computeAccelerationFromForces()
        ↓
Total MCI acceleration`}</FlowBlock>

          <div className="flowNote">
            The SBF thrust vector is transformed using the <strong>current spacecraft attitude</strong>, not a static
            initialization orientation. Controller output remains an actuation request; propulsion owns command-to-force
            conversion and physics owns state-derivative evaluation.
          </div>
        </section>

        <section id="propagation" className="flowSection">
          <h2>4. Physics Calculation to State Propagation</h2>

          <p>
            <code>spacecraft::updateStep()</code> advances time and actuators before evaluating contact.
            <Link to="/mathematics/surface-contact"> Surface support</Link> selects the motion model independently
            of damage. A stationary surface start establishes contact before the first command.
          </p>

          <FlowBlock>{`updateKinematics(dt)
  ├─ SurfaceBound → evaluate support
  │    ├─ positive → co-rotate position and attitude, then return
  │    └─ otherwise → release into FreeFlight
  └─ FreeFlight → updateMovementData(dt)
       ├─ integrate translation and rotation
       └─ resolveSurfaceImpact() → apply damage once if incoming

updateFrames(time)
updateSpacecraftIntegrity()
Reset engine targets unless Operational
Update total mass from remaining fuel`}</FlowBlock>

          <p>
            Derived frame representations are reconstructed only after the current step has been committed.
            <code>SimulationFrameContext</code> therefore represents one coherent snapshot of the authoritative state.
          </p>
        </section>

        <section id="frames" className="flowSection">
          <h2>5. Mission Context and Derived Runtime Frames</h2>

          <p>
            SDF separates stable mission references from state-dependent frame representations.
            <code>MissionContext</code> contains mission-level references; <code>SimulationFrameContext</code>{' '}
            contains frame representations derived from the current spacecraft state.
          </p>

          <div className="flowGrid">
            <div className="flowCard">
              <h3>MissionContext</h3>
              <ul>
                <li>Canonical landing site in MSC</li>
                <li>Derived landing-site state in MCMF</li>
                <li>Derived landing-site state in MCI</li>
                <li>Landing-site ENU frame</li>
              </ul>
              <p>These are persistent mission references, not propagated spacecraft state.</p>
            </div>

            <div className="flowCard">
              <h3>SimulationFrameContext</h3>
              <ul>
                <li>MCI spacecraft state</li>
                <li>MCMF spacecraft state</li>
                <li>MSC latitude / longitude / altitude</li>
                <li>ENU spacecraft state and ENU frame</li>
                <li>LVLH spacecraft state and LVLH frame</li>
                <li>SBF frame derived from current attitude and origin</li>
              </ul>
            </div>
          </div>

          <FlowBlock>{`Authoritative StateVector
        ↓
spacecraft::updateFrames(time)
        ↓
MCI_State
        ↓
MCMF_State
   ├──→ MSC_State
   └──→ ENU_State

MCI_State
   └──→ LVLH_State

StateVector attitude + origin
   └──→ SBF_Frame`}</FlowBlock>
        </section>

        <section id="telemetry" className="flowSection">
          <h2>6. Backend State to Frontend Telemetry</h2>

          <p>
            Backend domain state remains inside the simulation engine. After each completed step, one coherent
            backend snapshot is mapped into a frontend-facing <code>TelemetryDTO</code>.
          </p>

          <LayerLegend />

          <div className="layerFlow">
            <div className="archLayer archLayerBackend">
              <div className="archLayerLabel">Backend</div>
              <FlowBlock>{`spacecraft::time ───────────┐
StateVector ─────────────────┤
SimulationFrameContext ──────┼──→ simData
MissionContext ──────────────┤
propulsion / tanks / sensors ┤
InputArbiter mode flags ─────┘`}</FlowBlock>
            </div>

            <div className="layerBoundaryArrow" aria-hidden="true">↓</div>

            <div className="archLayer archLayerInterface">
              <div className="archLayerLabel">Interface Layer</div>
              <FlowBlock>{`TelemetryMapper
      ↓
TelemetryDTO`}</FlowBlock>
            </div>

            <div className="layerBoundaryArrow" aria-hidden="true">↓</div>

            <div className="archLayer archLayerFrontend">
              <div className="archLayerLabel">Frontend / Application</div>
              <FlowBlock>{`SimulationWorker
   ├──→ telemetry history
   └──→ stateUpdated(...)
             ↓
       Qt thread boundary
             ↓
       cockpit / visualization`}</FlowBlock>
            </div>
          </div>

          <p>
            The same layer colors are intentionally reused in the reverse direction. Backend state is aggregated into
            <code>simData</code>, translated at the interface boundary into <code>TelemetryDTO</code>, and then consumed
            by the worker/application layer for history recording and UI delivery.
          </p>

          <h3>Attitude-control mode telemetry</h3>

          <p>
            The active rotational automation mode is read from <code>InputArbiter</code> after the spacecraft step and
            added to the same <code>simData</code> snapshot. The interface layer maps these values into the dedicated
            <code>TelemetryDTO::Automation</code> group.
          </p>

          <FlowBlock>{`InputArbiter
  ├─ isKillRotationActive()
  └─ isStabilizeActive()
        ↓
simData
  ├─ killRotationActive
  └─ stabilizeActive
        ↓
TelemetryMapper
        ↓
TelemetryDTO::Automation
  ├─ killRotationActive
  └─ stabilizeActive
        ↓
Cockpit history / XML export`}</FlowBlock>

          <h3>Authoritative simulation time</h3>
          <FlowBlock>{`spacecraft::time
        ↓
simData::time
        ↓
TelemetryMapper
        ↓
TelemetryDTO::time
        ↓
Cockpit / Export`}</FlowBlock>

          <p>
            The worker does not maintain a second simulation clock. The backend time used for time-dependent frame
            derivation is the same time exposed to telemetry consumers and scientific export.
          </p>
        </section>

        <section id="recording" className="flowSection">
          <h2>7. Telemetry Recording and XML Export</h2>

          <p>
            Scientific export reuses the same <code>TelemetryDTO</code> snapshots consumed by the frontend.
            Recording is owned by <code>SimulationWorker</code>; XML serialization is delegated to
            <code>TelemetryXmlExporter</code>.
          </p>

          <FlowBlock>{`simData
   ↓
TelemetryMapper
   ↓
TelemetryDTO
   ↓
SimulationWorker
   ├──→ stateUpdated → Cockpit / Visualization
   └──→ telemetryHistory_
                  ↓ export request
          TelemetryXmlExporter
                  ↓
            XML telemetry file`}</FlowBlock>

          <p>
            The XML snapshot preserves the automatic attitude-control state explicitly:
          </p>

          <FlowBlock>{`<automation>
  <killRotationActive>true|false</killRotationActive>
  <stabilizeActive>true|false</stabilizeActive>
</automation>`}</FlowBlock>

          <p>
            This allows controller activation, settling behavior, and RCS response to be correlated precisely during
            telemetry-based verification without inferring the control mode indirectly from thruster activity.
          </p>

          <ul>
            <li>One snapshot is recorded after each completed backend simulation step.</li>
            <li>Pause adds no snapshots because no backend steps are executed.</li>
            <li>Stop terminates the active session but does not silently overwrite recorded history.</li>
            <li>Starting a new run with existing history requires explicit overwrite confirmation before clearing it.</li>
            <li><code>TelemetryXmlExporter</code> serializes existing history; it does not generate simulation state.</li>
          </ul>

          <div className="flowNote">
            Cockpit visualization and XML export therefore share one telemetry contract and one coherent per-step snapshot.
          </div>
        </section>

        <section id="lifecycle" className="flowSection">
          <h2>8. Simulation Lifecycle</h2>

          <p>
            The runtime lifecycle distinguishes initial start, pause/resume, and stop/reset. Resume continues the
            existing backend state; it must not reinitialize the spacecraft.
          </p>

          <FlowBlock>{`Configuration available
        ↓
Start requested
        ↓
initialized?
   ├── no ─→ existing history?
   │             ├── yes → overwrite confirmation → clear history
   │             └── no
   │                    ↓
   │              backend initialize
   │                    ↓
   └── yes ─────────→ start QTimer
                         ↓
                   simulation steps

Pause → stop QTimer only
        ↓
 preserve backend state + time + fuel + attitude
 + active controller state
        ↓
Resume → start QTimer, no reinitialization

Stop → stop QTimer
       → reset UI telemetry
       → backend reset
       → initialized = false`}</FlowBlock>

          <ul>
            <li><strong>Initial start:</strong> creates and initializes the backend simulation session.</li>
            <li><strong>Pause:</strong> freezes the step timer while preserving the complete backend state.</li>
            <li><strong>Resume:</strong> continues the existing initialized session.</li>
            <li><strong>Stop:</strong> terminates/resets the active simulation session.</li>
            <li><strong>Restart after stop:</strong> creates a new session from configuration after any required history confirmation.</li>
          </ul>
        </section>

        <section id="ownership" className="flowSection">
          <h2>9. State Ownership Summary</h2>

          <div className="flowGrid">
            <div className="flowCard">
              <h3>Authoritative runtime state</h3>
              <p>
                <strong>StateVector</strong> is owned by <strong>spacecraft</strong> and is the source of truth for
                propagated position, velocity, attitude, and angular velocity.
              </p>
            </div>

            <div className="flowCard">
              <h3>Simulation time</h3>
              <p>
                <strong>spacecraft::time</strong> is the authoritative backend simulation clock and is propagated
                through <strong>simData</strong> into <strong>TelemetryDTO</strong>.
              </p>
            </div>

            <div className="flowCard">
              <h3>Mission references</h3>
              <p>
                <strong>MissionContext</strong> holds stable mission-specific navigation references such as the
                landing site and its derived reference frames.
              </p>
            </div>

            <div className="flowCard">
              <h3>Derived frame state</h3>
              <p>
                <strong>SimulationFrameContext</strong> is reconstructed from the authoritative state after each
                commit and is not independently integrated.
              </p>
            </div>

            <div className="flowCard">
              <h3>Control authority</h3>
              <p>
                <strong>InputArbiter</strong> owns the current manual/automatic authority flags for main-engine,
                Kill Rotation, and Stabilize command selection.
              </p>
            </div>

            <div className="flowCard">
              <h3>Attitude-control state</h3>
              <p>
                <strong>AttitudeController</strong> owns the captured Stabilize target quaternion and its internal
                hysteresis/correction state. It does not own or directly modify spacecraft physical state.
              </p>
            </div>

            <div className="flowCard">
              <h3>Telemetry snapshot</h3>
              <p>
                <strong>simData</strong> aggregates one backend step into the frontend/export-facing
                <strong> TelemetryDTO</strong> contract.
              </p>
            </div>

            <div className="flowCard">
              <h3>Recorded telemetry</h3>
              <p>
                <strong>SimulationWorker</strong> owns the telemetry history. <strong>TelemetryXmlExporter</strong>{' '}
                serializes that history without owning simulation state.
              </p>
            </div>
          </div>
        </section>

        <section id="reproducibility" className="flowSection">
          <h2>Research Data and Reproducibility</h2>
          <p>
            Recorded telemetry is an output of the simulation pipeline. For a reproducible
            scientific investigation, exported data should be accompanied by sufficient
            information to reconstruct and interpret the experiment, including:
          </p>
          <ul>
            <li>Software revision, build configuration and relevant model versions.</li>
            <li>Initial state, coordinate frames, units, spacecraft configuration and physical assumptions.</li>
            <li>Integration scheme, timestep, run duration and applied control inputs or their generation method.</li>
            <li>Output sampling, recorded quantities, termination conditions and analysis scripts.</li>
          </ul>
          <div className="flowNote">
            The current telemetry recording and XML export provide a data source;
            they are not a guarantee that every item of experimental provenance is
            automatically recorded. Additional metadata and datasets must be preserved
            as required by the investigation.
          </div>
          <p>See <Link to="/research/questions">Research Questions</Link>{' '}
            and <Link to="/research/reports">Scientific Reports</Link> for investigation-specific methodology and data requirements.</p>
        </section>

        <section className="flowSourceLink">
          <h2>Contributor-Level Reference</h2>
          <p>
            This website presents the stable architectural view. The code-near reference, including detailed
            subsystem responsibilities and implementation-oriented data-flow notes, is maintained with the simulation
            source in <a href="https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/blob/main/docs/data-flow-diagrams.md">docs/data-flow-diagrams.md</a>.
          </p>
          <p>
            Return to the <Link to="/simulation/architecture">SDF Architecture overview</Link> for subsystem structure,
            physics, propulsion, frontend, and backend architecture.
          </p>
        </section>
      </main>
    </Layout>
  );
}
