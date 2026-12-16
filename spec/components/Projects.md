# Projects Spec

Mirrored spec for `src/components/Projects.astro`.

## Contract

- **Component**: Showcase grid highlighting open-source projects framed in an OS workbench window `SESSION://projects.manifest` with telemetry badges, technical tags, direct repository and live demo links, and modal inspector triggers.

### Public Interface

#### Render
- **In**: None (uses internal `projects` array).
- **Out**: Section container with outer OS window frame, 4 project cards, and child `ProjectInspector` modal container.
- **Flow**:
  1. Render outer workbench window frame with titlebar and path breadcrumb `~/projects`.
  2. Iterate over project records and render metadata, tags, and direct links (`GitHub Repo`, `Live Demo`).
  3. Render `[INSPECT]` button triggering OS `<dialog>` modals.
  4. Mount `ProjectInspector` component passing project details.
