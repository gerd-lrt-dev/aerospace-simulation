// Research registry: one entry per investigation; publication records are optional.
// Keep proposal status distinct from publication and external peer-review status.
export const researchStudies = [
  {
    id: 'SR01',
    slug: 'sr01',
    title: 'Numerical Energy Conservation in Lunar Orbit Propagation',
    field: 'Orbital Mechanics & Numerical Simulation',
    type: 'Computational study',
    status: 'Proposed',
    objective: 'Investigate the accuracy and long-term conservation properties of the current Euler-based lunar orbit propagation, using reproducible baseline data to inform the selection of advanced integration methods for Release 2.',
    questions: [
      'How accurately does SDF reproduce the analytical circular two-body lunar orbit over one and multiple periods?',
      'How do timestep and propagation duration affect energy, angular momentum, radius and phase errors?',
      'What numerical methods are justified by the observed errors and computational cost?',
    ],
    hypothesis: 'Forward Euler introduces secular energy growth for circular central-force motion. The actual SDF implementation must be inspected and this hypothesis tested rather than assumed. Smaller timesteps are expected to improve finite-time accuracy. RK4 and symplectic methods are candidates, not demonstrated improvements unless measured.',
    methodology: [
      'Use the existing central lunar gravity model in the MCI frame, with constant mass, no thrust or physical perturbations, and an analytical circular-orbit reference.',
      'Characterize propagation over 1, 10 and 100 reference periods with fixed timesteps of 1, 0.5 and 0.25 s, or justified alternatives, following T24.',
      'Measure specific mechanical energy, angular momentum, radius, phase and trajectory errors, timestep convergence and runtime; document any terminated runs.',
      'Publish reproducible CSV data, analysis scripts, configuration, commit SHA, compiler and build information, and distinguish measured results from theoretical expectations.',
    ],
    capabilities: [
      'Existing translational dynamics, central lunar gravity and Euler integration',
      'Analytical circular-orbit reference and reproducible long-duration characterization (T24)',
      'Advanced numerical integration for Release 2 (D13), informed by the study findings',
    ],
    limitations: 'The planned study concerns numerical error in an idealized two-body model, not physical lunar orbit stability under mascons or third-body perturbations. No quantitative results or conclusions are available on this website yet.',
    issues: [
      { id: 'SR01', number: 94, title: 'Scientific report and research specification' },
      { id: 'T24', number: 93, title: 'VER-TRA-002 — Circular Lunar Orbit; baseline data' },
      { id: 'D13', number: 23, title: 'Advanced numerical integration for Release 2' },
    ],
    report: null,
    discussionUrl: null,
  },
];

export const publishedReports = researchStudies.filter(study => study.report?.published === true);
export const issueUrl = number => 'https://github.com/gerd-lrt-dev/spaceflight-dynamics-framework/issues/' + number;
export const questionUrl = study => '/research/questions/' + study.slug;
