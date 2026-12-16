# TechStack Spec

Mirrored spec for `src/components/TechStack.astro`.

## Contract

- **Component**: Categorized skill inventory displaying technical proficiencies framed inside an OS workbench window `SESSION://systems.inventory` with framed mini domain windows.

### Public Interface

#### Render
- **In**: None (uses internal categorized data).
- **Out**: Section element with outer OS window frame and 3 framed domain cards populated with technology badges.
- **Flow**:
  1. Render outer workbench window frame with titlebar and path breadcrumb `~/systems`.
  2. Iterate over categorized domains (Systems Languages, Intelligent Computing & Edge AI, Infrastructure & Governance).
  3. Map skills into styled badge elements with descriptions inside framed domain blocks.
