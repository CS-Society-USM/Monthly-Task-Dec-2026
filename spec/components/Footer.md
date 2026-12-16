# Footer Spec

Mirrored spec for `src/components/Footer.astro`.

## Contract

- **Component**: Page footer displaying copyright notice, dynamic year, USM affiliation, and framework and verification notices.

### Public Interface

#### Render
- **In**: None.
- **Out**: Footer element with metadata and governance verification labels.
- **Flow**:
  1. Calculate current year via `new Date().getFullYear()`.
  2. Render copyright statement and technology credit marks.
