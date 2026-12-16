# Projects Spec

Mirrored spec for `src/components/Projects.astro`.

## Contract

- **Component**: Showcase grid highlighting open-source projects (ESP32-S3 LLM Cluster, agent-guard, lzh_os, quancoms) with descriptions, badges, tags, and source links.

### Public Interface

#### Render
- **In**: None (uses internal `projects` array).
- **Out**: Section element with 4 project cards containing metadata, tags, and links.
- **Flow**:
  1. Iterate over project records.
  2. Render project badges, titles, descriptions, and technology tags.
  3. Provide clickable links to GitHub repositories and overview documentation.
