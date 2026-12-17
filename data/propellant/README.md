# B16 manual depletion record

Source: maintainer-supplied `telemetry(4).xml`, telemetry schema 1.0,
777 samples, dt = 0.05 s, first/last recorded timestamps 0.05/38.85 s.
Source SHA-256: `32ca222fe40a380f183f656139433559547bd6de4e5fa1c3977201f38173c70b`.

The CSV contains only relevant time, tank mass and thrust data. Main and RCS
tank roles are selected by XML role, RCS sums are sums of scalar magnitudes
(not net resultant forces), and the RCS detail shows `RCS_PosX`.
The original XML is not included. No smoothing, resampling, or clipping was
applied. The 1e-12 kg threshold is used only for the visual depletion marker;
tiny floating-point residues are preserved in CSV.

The source does not identify the exact build or full simulation configuration.
The documented implementation was reviewed at SDF commit
`05a17004214e580f43c8571190a7717f5e2ae925`, not asserted as the export build.
This is illustrative manual-run evidence, not independent validation.
The known aggregate main-engine mass-flow field is excluded (B18 #101).

Regenerate the reduced CSV and figures with:
```sh
python scripts/plot_propellant_telemetry.py 'path/to/telemetry(4).xml'
```
Requires Python and matplotlib. The shaded interval in each detail chart
identifies the final limited simulation step. Lines connect samples, not a
continuous, measured within-step force trajectory.


The main-engine response figure (`static/img/math/thrust-response.png`)
uses the initial firing before depletion. The time constant is inferred
from the constant-command samples by fitting
`log((F_cmd - F(t))/(F_cmd - F(t0))) = -(t-t0)/tau` through the origin.
For this export, t0 = 3.35 s, tau = 0.60 s and the 3.95 s sample
closes 63.2% of the remaining gap to the target. No configured tau or
unrecorded nominal actuator state is assumed.
