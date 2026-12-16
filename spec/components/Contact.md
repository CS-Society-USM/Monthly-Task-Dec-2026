# Contact Spec

Mirrored spec for `src/components/Contact.astro`.

## Contract

- **Component**: Contact section providing channels for personal email, academic email, GitHub profile, and LinkedIn networking.

### Public Interface

#### Render
- **In**: None (uses internal `contacts` array).
- **Out**: Section element with clickable contact cards.
- **Flow**:
  1. Map contact channels (Personal Email, USM Email, GitHub, LinkedIn).
  2. Format active links with protocol prefixes (`mailto:` or `https://`).
