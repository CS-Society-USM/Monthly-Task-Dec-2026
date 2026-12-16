# Contact Spec

Mirrored spec for `src/components/Contact.astro`.

## Contract

- **Component**: Contact section framed in an OS workbench window `SESSION://comlink.transceiver` providing clickable contact cards for personal email, academic email, GitHub profile, and LinkedIn networking, alongside an embedded direct contact form.

### Public Interface

#### Render
- **In**: None (uses internal `contacts` array).
- **Out**: Section element with outer OS window frame, clickable contact cards, and interactive message submission form.
- **Flow**:
  1. Render outer workbench window frame with titlebar and path breadcrumb `~/connect`.
  2. Map contact channels (Personal Email, USM Email, GitHub, LinkedIn).
  3. Format active links with protocol prefixes (`mailto:` or `https://`).
  4. Render direct message form for sending inquiries without opening mail clients.
  5. Attach client-side async submission handler to display real-time feedback.
