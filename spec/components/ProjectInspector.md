# ProjectInspector Spec

Mirrored spec for `src/components/ProjectInspector.astro`.

## Contract

- **Component**: Accessible native HTML5 `<dialog>` container rendering retro OS-styled application modal windows for deep-dive technical project inspection.

### Props

- `projects`: `ProjectDetail[]` - Array of project specification objects including telemetry, architecture highlights, and links.

### Public Interface

#### Render
- **In**: `{ projects: ProjectDetail[] }` via `Astro.props`.
- **Out**: Container holding hidden `<dialog>` elements with OS titlebars and specification bodies.
- **Flow**:
  1. Render window titlebar with macOS/UNIX control dots and close buttons.
  2. Render technical specifications table and architecture bullet lists.
  3. Bind client-side click events for modal opening via `showModal()` and closing via Escape, close buttons, and backdrop click.
