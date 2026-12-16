# StatusBar Spec

Mirrored spec for `src/components/StatusBar.astro`.

## Contract

- **Component**: Fixed bottom status bar providing persistent telemetry on cluster status, hardware bus readiness, `agent-guard` compliance, and active workbench path tracking.

### Public Interface

#### Render
- **In**: None.
- **Out**: Bottom status bar pinned to the viewport.
- **Flow**:
  1. Render system readiness LED and cluster node telemetry.
  2. Display active governance badge confirming `agent-guard` verification.
  3. Wire `IntersectionObserver` observing section elements to update the active location string in real time.
