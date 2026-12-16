# Navbar Spec

Mirrored spec for `src/components/Navbar.astro`.

## Contract

- **Component**: Sticky sub-header path-style navigation bar supporting terminal prompt path tracking (`~/overview`, `~/profile`, etc.) and collapsible mobile menu.

### Public Interface

#### Render
- **In**: None (uses internal `navItems` array).
- **Out**: Sticky navigation element with terminal prompt, path links, and mobile toggle drawer.
- **Flow**:
  1. Render terminal prompt (`zihong@usm:`) with dynamic active path indicator.
  2. Render path navigation anchor links with dollar-sign prefixes.
  3. Wire `IntersectionObserver` to track viewport position and highlight the active path.
