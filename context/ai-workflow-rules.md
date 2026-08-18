# AI Workflow Rules

## Approach

Build the School Management System incrementally using a specification-driven, context-first workflow.

The project context files are the primary source of truth for implementation:

- `project-overview.md` — what the product is, its goals, scope, features, and success criteria.
- `architecture.md` — system architecture, technology stack, boundaries, storage, security, tenancy, and invariants.
- `ui-context.md` — visual language, components, layouts, accessibility, and interaction patterns.
- `code-standards.md` — implementation conventions, coding rules, testing, security, and file organization.
- `progress-tracker.md` — current implementation status, completed work, known issues, and open questions.
- `srs.md` and other detailed specifications — authoritative feature and workflow requirements when they are available.

Always implement against these specifications. Do not infer or invent product behavior when the specifications do not define it.

When specifications conflict, stop and identify the conflict rather than silently choosing one. The conflict should be resolved in the appropriate documentation before implementation continues.

## Development Principles

- Build one coherent feature unit at a time.
- Prefer small, verifiable increments over large speculative changes.
- Understand existing code before modifying it.
- Reuse existing components, services, utilities, API contracts, and patterns whenever possible.
- Keep frontend, backend, database, and documentation changes synchronized.
- Treat security, authorization, validation, tenant isolation, and data integrity as non-negotiable requirements.
- Never bypass an architectural rule merely to make a feature work quickly.
- Do not replace a real implementation with mock data when the requirement requires persistent backend functionality.
- Do not declare a feature complete until its defined end-to-end behavior has been verified.
- Keep changes focused and avoid unrelated refactoring during feature implementation.

## Scoping Rules

- Work on one feature unit at a time.
- Define the feature's boundaries before implementation.
- Prefer changes that can be tested and reviewed independently.
- Do not combine unrelated modules in one implementation step.
- Separate UI work, API work, database changes, and infrastructure changes when combining them would make verification unclear.
- If a feature legitimately spans multiple layers, implement the layers as a coordinated unit while keeping responsibilities separated.
- Avoid speculative future features.
- Avoid building advanced modules before their required foundation exists.

## Feature Unit Definition

A feature unit should have:

1. A clear user-facing purpose.
2. Defined roles and permissions.
3. Defined data requirements.
4. Defined business rules and workflow.
5. Defined UI states and interactions.
6. Defined API behavior where applicable.
7. Defined database changes where applicable.
8. Defined validation and error handling.
9. Defined tests or verification steps.
10. A clear completion condition.

Example feature units include:

- Student registration
- Student enrollment
- Teacher assignment
- Attendance recording
- Assessment creation
- Grade entry
- Report-card generation
- Fee structure creation
- Payment recording
- Parent access to a student's results

Do not implement an entire module such as “Finance” or “Academic Management” as one uncontrolled task. Break it into verifiable feature units.

## When to Split Work

Split an implementation step if it combines:

- Multiple unrelated UI workflows.
- Multiple unrelated API routes.
- Independent database domains.
- UI changes with unrelated infrastructure changes.
- Several roles with substantially different workflows that have not been specified together.
- New behavior and a large unrelated refactor.
- Behavior that is not clearly defined in the context files.
- Multiple critical financial or academic operations that cannot be independently verified.
- Changes large enough that failures cannot be isolated quickly.

If a change cannot be verified end to end within its defined scope, the scope is too broad and should be split.

## Requirements Before Implementation

Before coding a feature, the AI agent must:

1. Identify the relevant requirements in the project documentation.
2. Identify affected roles and permissions.
3. Identify affected domain entities and relationships.
4. Identify whether the feature affects tenant isolation.
5. Identify affected frontend pages/components.
6. Identify affected API endpoints/services.
7. Identify required database changes.
8. Identify validation and error states.
9. Identify existing code that should be reused.
10. Identify tests required to verify the feature.

If any critical requirement is missing or ambiguous, do not guess.

## Handling Missing Requirements

- Do not invent product behavior that is not defined in the context files.
- If a requirement is ambiguous, resolve it in the relevant specification before implementing.
- If a requirement is missing, add it as an open question in `progress-tracker.md` before continuing.
- If the missing requirement affects security, permissions, financial calculations, academic grading, tenant isolation, or data integrity, implementation must stop until it is clarified.
- Reasonable implementation details that do not change product behavior may be chosen by the agent, but they must follow the architecture and code standards.
- Do not silently introduce assumptions that future developers or agents would mistake for confirmed requirements.

## School Management System Safety Rules

The AI agent must give special attention to:

- Student privacy.
- Parent/guardian relationship validation.
- Teacher access boundaries.
- Role and permission enforcement.
- School/tenant data isolation.
- Academic-year and enrollment history.
- Attendance integrity.
- Grade and examination integrity.
- Financial transaction integrity.
- Auditability of critical administrative operations.
- Secure handling of student/staff documents and profile images.

Never assume that a user can access a record simply because they know its database ID.

Never trust a client-provided `school_id`, `student_id`, `teacher_id`, or role as sufficient authorization.

## Multi-Tenant Rules

- Treat the school as the primary tenant boundary.
- Every school-owned operation must be executed within an authenticated tenant context.
- Tenant context must be derived from the authenticated user whenever possible.
- Every protected query must enforce tenant scope.
- Never expose another school's records through IDs, filters, search, exports, reports, or relationships.
- Test cross-tenant access explicitly for new features.
- Super Admin cross-school functionality must be intentional and explicitly authorized.
- Do not introduce a new school-owned entity without defining how its tenant relationship is enforced.

## Permission Rules

Before implementing a feature, explicitly determine:

- Which roles can view it.
- Which roles can create it.
- Which roles can update it.
- Which roles can delete/archive it.
- Which roles can approve or publish it.
- Which roles can export it.

Authorization must be enforced on the backend. Frontend role checks are for UX and navigation only.

If a feature changes permissions, update the role/permission documentation and relevant tests.

## Data and Database Changes

When a feature requires database changes:

1. Update the data model specification when necessary.
2. Create a version-controlled migration.
3. Add appropriate constraints and indexes.
4. Preserve tenant isolation.
5. Preserve historical records.
6. Update repositories/services and API contracts.
7. Add or update tests.
8. Verify migration behavior against a clean database and the existing schema where practical.

Never manually modify production schema outside the migration process.

Do not delete or rename existing columns/tables merely to simplify implementation without an explicit migration plan and documented impact.

## API Workflow

For every new or modified endpoint:

1. Confirm the endpoint is required by the feature.
2. Define request and response contracts.
3. Validate input.
4. Authenticate the caller.
5. Authorize the operation.
6. Establish tenant scope.
7. Execute the business operation through the application/service layer.
8. Apply appropriate transaction boundaries.
9. Return a consistent API response.
10. Handle expected errors safely.
11. Add tests for success and authorization/validation failures.
12. Update API documentation when required.

Controllers must not become containers for business logic.

## UI Workflow

For every new or modified UI feature:

1. Check `ui-context.md`.
2. Reuse existing shared components.
3. Follow established navigation and page patterns.
4. Implement loading, empty, error, and permission-denied states.
5. Validate forms before submission.
6. Provide clear success/failure feedback.
7. Ensure responsive behavior.
8. Ensure keyboard and accessibility support.
9. Keep business logic out of presentation components.
10. Verify that the UI reflects actual backend permissions rather than assuming access.

Do not create a visually different pattern for one feature when an established system pattern already exists.

## Financial Feature Rules

Financial features require additional verification.

- Never use floating-point arithmetic for persisted monetary values.
- Preserve payment history.
- Make payment recording transactional.
- Prevent accidental duplicate payment operations where possible.
- Verify invoice/student relationships before recording payments.
- Calculate balances from authoritative financial records.
- Protect financial reports according to role permissions.
- Audit critical financial mutations.
- Test rounding, partial payments, overpayments, discounts, and relevant edge cases when supported by the specification.

## Academic Feature Rules

Academic features require explicit academic context.

- Identify the academic year and term where applicable.
- Preserve enrollment history.
- Ensure classes, sections, subjects, teachers, and students are correctly related.
- Do not allow unauthorized grade changes.
- Published results must follow the documented correction workflow.
- Grade calculations must follow configured grading rules.
- Test boundary scores and grading-scale conditions.
- Attendance must be associated with the correct student, date, and academic context.

## Protected Files

Do not modify the following unless explicitly instructed or the change is required by the documented feature:

- `components/ui/*` or the equivalent shared generated UI primitives — preserve established component behavior and conventions.
- Third-party library internals.
- Lock files unless dependency changes require them.
- Database migration history that has already been applied to shared/production environments.
- Environment files containing secrets.
- Generated files that are regenerated by a documented build process.
- Existing API contracts used by other clients unless the change is explicitly coordinated.

If a protected file must change, explain why and keep the change minimal.

## Documentation Synchronization

Update the relevant documentation whenever implementation changes:

- System architecture or boundaries.
- Technology stack.
- Storage model.
- Authentication or authorization model.
- Multi-tenancy rules.
- Code conventions or standards.
- UI patterns or design-system rules.
- Feature scope.
- Business workflows.
- Database model.
- API contracts.
- Known limitations or open questions.

Documentation should describe the actual implemented system, not an aspirational system that does not exist.

## Progress Tracking

After each completed feature unit:

- Update `progress-tracker.md`.
- Record what was implemented.
- Record database/API/UI changes where relevant.
- Record tests and verification performed.
- Record known limitations.
- Record unresolved issues.
- Record new open questions.
- Do not mark a feature complete if required verification is missing.

The progress tracker should make it possible for a new AI agent to understand the current project state without reconstructing it from the entire codebase.

## Verification Before Completion

Before declaring a feature unit complete:

1. Confirm the requested behavior matches the specification.
2. Confirm tenant isolation is preserved.
3. Confirm authentication and authorization work as required.
4. Confirm validation works for valid and invalid input.
5. Confirm loading, empty, error, and permission states exist where applicable.
6. Confirm database migrations succeed.
7. Confirm relevant unit/integration tests pass.
8. Confirm relevant end-to-end tests pass where applicable.
9. Confirm frontend type checking passes.
10. Confirm linting passes.
11. Confirm the production build passes.
12. Update `progress-tracker.md`.

For the Next.js frontend, run the project's configured build command (for example `npm run build`) rather than assuming a particular command if the project configuration differs.

For backend changes, run the project's configured Maven/Gradle build and test commands.

## Before Moving to the Next Unit

1. The current feature unit works end to end within its defined scope.
2. No invariant defined in `architecture.md` was violated.
3. No requirement was silently invented.
4. `progress-tracker.md` reflects the completed work.
5. Relevant frontend checks pass.
6. Relevant backend checks pass.
7. Relevant tests pass.
8. Database migrations and schema changes are verified.
9. Documentation is synchronized where architecture, scope, workflow, API, data, or UI behavior changed.
10. The codebase remains in a buildable state.

Only then should the AI agent begin the next feature unit.
