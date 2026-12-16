# SystemBar Spec

Mirrored spec for `src/components/SystemBar.astro`.

## Contract

- **Component**: Top operating system status bar displaying system branding, live clock, ambient cyberpunk BGM toggle, Web Audio retro mechanical click toggle, theme toggle, and repository link.

### Public Interface

#### Render
- **In**: None.
- **Out**: Top fixed header bar with telemetry items and interactive system controls.
- **Flow**:
  1. Render system identity (`lzhOS v1.0.0`) with animated green status LED.
  2. Mount real-time digital clock updating every 1000ms.
  3. Wire ambient BGM switch toggling global `window.toggleBGM()`.
  4. Wire audio SFX switch toggling global `window.setSoundEnabled()`.
  5. Wire color theme switcher toggling `dark` class on root HTML document.
