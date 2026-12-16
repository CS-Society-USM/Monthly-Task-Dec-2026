# Index Page Spec

Mirrored spec for `src/pages/index.astro`.

## Contract

- **Component**: Root index route assembling page components into the primary single-page portfolio layout.

### Public Interface

#### Render
- **In**: None (Astro route entrypoint).
- **Out**: Assembled HTML document rendered via `Layout`.
- **Flow**:
  1. Wrap child sections within root `Layout`.
  2. Sequentially render `Navbar`, `Hero`, `About`, `TechStack`, `Projects`, `Contact`, and `Footer`.
