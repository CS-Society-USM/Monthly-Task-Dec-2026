# TechStack Spec

Mirrored spec for `src/components/TechStack.astro`.

## Contract

- **Component**: Categorized skill inventory displaying technical proficiencies across low-level systems, edge AI architectures, and modern web infrastructure.

### Public Interface

#### Render
- **In**: None (uses internal categorized data).
- **Out**: Section element with 3 category cards populated with technology badges.
- **Flow**:
  1. Iterate over categories (Systems Languages, Intelligent Computing & Edge AI, Web & Infrastructure).
  2. Map skills into styled badge elements with descriptions.
