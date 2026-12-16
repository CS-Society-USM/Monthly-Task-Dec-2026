# Navbar Spec

Mirrored spec for `src/components/Navbar.astro`.

## Contract

- **Component**: Sticky navigation header supporting anchor navigation, external GitHub link, dark/light theme toggle button, and responsive mobile menu drawer.

### Public Interface

#### Render
- **In**: None (uses internal `navLinks` list).
- **Out**: HTML header element with desktop links and mobile drawer.
- **Flow**:
  1. Render brand logo and desktop anchor links (`#about`, `#skills`, `#projects`, `#contact`).
  2. Render theme toggle button and mobile drawer toggle button.
  3. Mount client-side event listeners for theme toggling and mobile menu expansion.
