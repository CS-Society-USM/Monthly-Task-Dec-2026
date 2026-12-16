# Layout Spec

Mirrored spec for `src/layouts/Layout.astro`.

## Contract

- **Component**: Root HTML document wrapper providing typography, dark/light theme switching, and responsive viewport configuration.

### Props

- `title`: string - Page title rendered in `<title>` element.
- `description`: string (optional) - Meta description tag for SEO and social indexing.

### Public Interface

#### Render
- **In**: `{ title: string, description?: string }` via `Astro.props`.
- **Out**: Complete HTML5 document string with dark mode class and default head tags.
- **Flow**:
  1. Read theme preference from `localStorage` or system preferences via inline script.
  2. Set `dark` class on `<html>` element to prevent theme flicker on load.
  3. Synthesize Web Audio retro mechanical click sound effects on interactive elements.
  4. Provide ambient cyberpunk background music player (`/audio/bgm.mp3`, `toggleBGM`, `isBGMPlaying`).
  5. Render children inside `<slot />`.
