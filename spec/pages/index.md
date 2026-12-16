# Index Page Spec

Mirrored spec for `src/pages/index.astro`.

## Contract

- **Component**: Root index route assembling page components into the primary `lzhOS` single-page developer workbench.

### Public Interface

#### Render
- **In**: None (Astro route entrypoint).
- **Out**: Assembled HTML document rendered via `Layout`.
- **Flow**:
  1. Wrap child sections within root `Layout`.
  2. Sequentially render `SystemBar`, `Navbar`, `Hero`, `About`, `TechStack`, `Projects`, `Contact`, `Footer`, and `StatusBar`.
