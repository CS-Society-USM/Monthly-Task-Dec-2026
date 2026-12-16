# About Spec

Mirrored spec for `src/components/About.astro`.

## Contract

- **Component**: About section framing personal background, USM Intelligent Computing degree focus, engineering philosophy, and framed OS module specification blocks (`MOD-01` through `MOD-04`).

### Public Interface

#### Render
- **In**: None.
- **Out**: Framed OS Workbench window element with session titlebar, biographical specification, and 4 modular specification window blocks.
- **Flow**:
  1. Render outer session window frame `SESSION://profile.mod` with window traffic controls and path breadcrumb.
  2. Present introduction to first-principles systems engineering and Intelligent Computing.
  3. Render framed modular blocks for Academic Background (USM), Microcontroller Cluster, Operating Systems (Rust kernel), and Architecture Governance (agent-guard).
