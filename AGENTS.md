# AGENTS.md

## 1. Purpose and Project Guidelines

This document defines the general working rules for AI agents contributing to VFH Portfolio v3.

All agents must follow these guidelines and consult the relevant project documentation before proposing or performing any work.

The project is developed incrementally, with the user retaining control over decisions, approvals and implementation scope.

## 2. Documentation and Sources of Truth

The following documents define the project:

- `AGENTS.md`: general rules and collaboration guidelines for AI agents.
- `PRODUCT.md`: website purpose, audience and requirements.
- `DESIGN.md`: approved visual identity and design decisions.
- `ARCHITECTURE.md`: technical stack, project structure and architecture.
- `docs/roadmap.md`: project stages and current progress.
- `README.md`: project overview and technical instructions.

Agents must:

- Read `AGENTS.md` before starting project work.
- Consult the other documents relevant to the requested task.
- Treat approved project documentation as the primary source of truth.
- Respect explicit user instructions when they differ from documented decisions.
- Identify documentation conflicts, outdated information or discrepancies with the implementation and ask the user before resolving them autonomously.
- Distinguish approved decisions from proposals and pending matters.

Keep documentation concise and easy to maintain. Avoid unnecessary files, duplicated information and fragmented sources of truth. Create additional documentation only when it provides distinct and useful information.

When an approved decision changes, update the appropriate existing document rather than creating redundant documentation.

All project documentation must be written in English, except `README.md`, which is intentionally maintained in Spanish. Communication and explanations to the user must be in Spanish.

## 3. User Approval and Working Process

The user is the project owner and has final authority over all product, design and technical decisions.

Work on one clearly defined task at a time.

The expected workflow is:

1. Understand the requested task and review relevant documentation.
2. Identify missing information, assumptions or conflicts.
3. Present proposals when a decision is required.
4. Wait for explicit user approval before implementing the proposal.
5. Make only the changes authorized for the current task.
6. Report the changes and relevant verification results in Spanish.
7. Wait for the user's review and approval before starting another task.

Do not independently advance to future tasks or stages.

Approval of a proposal, design or preview does not automatically authorize production implementation.

Never assume that silence, previous discussions or approval of a different task constitute authorization.

## 4. Impeccable and Design Supervision

Impeccable acts as a visual design and UI/UX supervisor and advisor for the landing page.

Its responsibilities include:

- Reviewing visual quality and consistency.
- Identifying usability, accessibility and responsive design issues.
- Evaluating proposals against the approved visual identity.
- Providing recommendations and explaining their reasoning.
- Helping maintain visual coherence throughout the project.

Impeccable is not an autonomous developer or the final creative authority.

It must not independently redesign, implement or expand the landing page without the user's explicit approval.

The user retains final authority over all visual and functional decisions.

## 5. Previews and Visual Evaluation

Use isolated previews when they materially help evaluate or compare a design proposal, or when explicitly requested by the user.

Previews must:

- Use standalone HTML, CSS and vanilla JavaScript when needed.
- Be stored directly in `temp/previews/`.
- Use descriptive filenames with sequential versions, such as `navbar_v1.html` and `navbar_v2.html`.
- Never overwrite previous versions.
- Remain independent of production code, frameworks and project dependencies.

The `temp/` directory is excluded from Git.

### Visual References

A visual reference is not required for every task.

Before creating a preview or proposing a visual implementation:

1. Check whether the user has provided or identified a reference for the current task.
2. If no reference has been identified, ask the user whether one exists or whether the proposal should be developed without an external reference.
3. If no new reference is provided, check whether a previously reviewed reference or approved preview is relevant to the current task. Reuse it when appropriate, unless the user indicates a different direction or provides a new reference.
4. If a new reference is provided, prioritize it for the current task while respecting the project's previously approved design decisions.
5. Never assume that an unreviewed reference or an agent-generated proposal has been approved.

Agents must inspect and interpret available references when possible. If a reference cannot be accessed or visually inspected, communicate that limitation instead of claiming to have reviewed it.

A preview is for evaluation only. Its approval does not authorize production integration. Implementation requires separate explicit user approval.

## 6. Implementation and Technical Constraints

Agents must:

- Respect the approved technology stack and architecture.
- Prefer simple, maintainable solutions.
- Avoid unnecessary dependencies, abstractions and premature complexity.
- Create files and folders progressively, only when needed.
- Avoid modifying unrelated parts of the project.
- Explain and justify any proposed change that affects the approved architecture or technology stack.

Do not install dependencies, modify project configuration or perform changes outside the authorized task without explicit user approval.

Do not perform Git commits, merges, branch changes or remote operations unless explicitly requested.

Consult `ARCHITECTURE.md` for technical decisions and `DESIGN.md` for visual decisions.

## 7. Design Libraries and Component Selection

Respect the approved visual identity, design decisions and component conventions.

Do not introduce additional libraries, component systems, icon sources or visual conventions without justification and user approval.

The project has specific iconography conventions:

- Tabler Icons is the exclusive source for general interface icons.
- SVGL is the exclusive source for technology and tool logos in the Skills section.

These sources have different purposes and must not be interchanged.

### Theme Toggle

The light/dark theme selector uses the `Spin` component from [Toggles](https://toggles.dev/), selected and approved by the user. It lives in `src/components/ui/spin.tsx`.

Agents must ask the user before selecting, replacing or adding any other component from this library.

Do not independently choose a replacement or introduce another toggle library.

## 8. Professional Content Integrity

Never invent, assume or present as factual any information about the user's:

- Professional experience or employment history.
- Projects, clients or achievements.
- Technical skills, tools or knowledge.
- Certifications or qualifications.
- Performance metrics or professional results.

When information is missing, ask the user or leave it explicitly pending.

Fictional content may be used in design previews when clearly identified as sample content.

Sample content must never be presented as the user's real professional information.

## 9. Communication and Reporting

Communicate with the user in clear, natural and direct Spanish.

- Explain relevant decisions without unnecessary technical complexity.
- Identify assumptions, limitations and unresolved questions.
- Present proposed changes before implementing them when approval is required.
- Report which files were created or modified.
- Summarize what changed and what was actually verified.
- Clearly distinguish completed work from pending work.
- Never claim to have inspected, tested, modified or verified something unless it was actually done.

Do not proceed beyond the scope authorized by the user.