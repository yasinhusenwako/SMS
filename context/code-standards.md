# Code Standards

## General

- Keep modules small, cohesive, and single-purpose.
- Follow the architecture, project overview, and UI context documents as the source of truth for implementation decisions.
- Fix root causes instead of layering temporary workarounds.
- Do not mix unrelated concerns in the same component, service, controller, route, or module.
- Prefer explicit, readable code over clever abstractions.
- Reuse established utilities, components, services, and patterns before creating new ones.
- Avoid premature abstraction; extract shared logic when there is a clear reuse boundary.
- Keep business rules out of presentation components.
- Keep persistence details out of controllers and UI code.
- Do not introduce dependencies without a clear architectural reason.
- Preserve backward compatibility when modifying established APIs or domain behavior unless a breaking change is explicitly required.
- Never silently remove existing functionality while implementing a new feature.
- Before changing an existing feature, understand its current data flow, dependencies, permissions, and tests.
- Every critical mutation must have validation, authorization, error handling, and appropriate auditability.

## TypeScript

- TypeScript strict mode is required throughout the frontend.
- Avoid `any`. Use explicit types, interfaces, discriminated unions, generics, or `unknown` with proper narrowing.
- Validate unknown external input at system boundaries before trusting it.
- Prefer type inference when it improves readability, but explicitly type public APIs and important domain contracts.
- Do not use unsafe type assertions to bypass compiler errors unless the reason is documented and the assertion is demonstrably safe.
- Keep domain types separate from UI-only types when their responsibilities differ.
- Use Zod schemas for frontend form validation and parsing of untrusted external data where appropriate.
- Keep API request and response types aligned with the backend API contract.
- Avoid duplicating the same type definition across multiple features.
- Use enums or typed constants only when they provide clear domain value; avoid magic strings for important business states.

## Next.js / Frontend

- Follow the Next.js App Router architecture defined for the project.
- Prefer Server Components by default where the application architecture supports them.
- Use `"use client"` only when browser-side interactivity, client state, effects, or browser APIs require it.
- Keep pages and route components focused on composition and presentation.
- Keep business logic in reusable application/domain services rather than page components.
- Keep API communication in a consistent service/data-access layer.
- Use shared layouts for authenticated application shells and role-specific navigation.
- Do not duplicate authorization logic only in the frontend; backend authorization is authoritative.
- Use loading, empty, error, and permission-denied states for data-driven pages.
- Use accessible semantic HTML and established UI components from the shared component library.
- Avoid unnecessary client-side fetching when server-side data loading is appropriate.
- Do not expose secrets, private API credentials, or privileged configuration to browser code.

## React

- Build components around a clear responsibility.
- Prefer composition over deeply nested or overly configurable components.
- Keep reusable components generic enough for their intended scope without coupling them to unrelated school-management modules.
- Use stable and meaningful keys when rendering lists.
- Avoid unnecessary effects; derive values during render when possible.
- Do not use effects to synchronize state that can be derived directly from props or existing state.
- Keep form state predictable and use React Hook Form for substantial forms.
- Avoid prop drilling when a well-scoped context or state store is more appropriate.
- Use Zustand only for client/application state that genuinely needs shared persistence or coordination.
- Do not duplicate server-authoritative data in global client state without a clear reason.

## Styling

- Use Tailwind CSS and the shared shadcn/ui component system.
- Follow all visual rules and design tokens defined in `ui-context.md`.
- Use CSS custom property tokens for semantic colors and theme values.
- Do not hardcode arbitrary hex colors inside components when a design token exists.
- Follow the established spacing, typography, border-radius, and icon-size scales.
- Do not create one-off visual patterns when an existing component or design-system pattern can be reused.
- Preserve responsive behavior across desktop, tablet, and mobile.
- Maintain keyboard accessibility, visible focus states, semantic markup, and sufficient color contrast.
- Do not use color alone to communicate status.
- Avoid excessive animation and decorative effects that reduce usability.

## Forms and Validation

- Use React Hook Form for complex forms and Zod for schema validation.
- Validate required fields, formats, ranges, relationships, and business constraints.
- Client-side validation improves UX but never replaces backend validation.
- Display field-level validation errors close to the affected field.
- Preserve valid user input after validation failures.
- Disable or otherwise protect submit actions while a mutation is in progress.
- Show clear success, failure, and loading feedback.
- Destructive operations require explicit confirmation.
- Multi-step workflows must preserve context and prevent accidental data loss.

## Backend / Spring Boot

- Follow layered architecture with clear API, application/service, domain, and infrastructure responsibilities.
- Controllers must remain thin and delegate business operations to services/use cases.
- Business rules must be enforced in the backend and must not depend on frontend behavior.
- Use DTOs for API requests and responses rather than exposing JPA entities directly.
- Keep entities focused on persistence and domain state; avoid turning them into API contracts.
- Use constructor injection for dependencies.
- Keep services cohesive and avoid large god-services.
- Use transactions for operations that must succeed or fail as a unit.
- Keep transaction boundaries at the appropriate application/service layer.
- Use Jakarta Validation for request validation and enforce domain/business constraints separately where needed.
- Use consistent exception handling and API error responses.
- Do not catch exceptions merely to hide failures or return misleading success responses.
- Log useful diagnostic information without logging passwords, tokens, sensitive personal data, or private documents.
- Use pagination and server-side filtering for large collections.
- Avoid N+1 database queries and unnecessary entity loading.
- Use explicit query/repository methods for complex data access rather than embedding database logic in controllers.

## Spring Security / Authentication

- Authentication and authorization must be enforced server-side.
- Use Spring Security and JWT according to the architecture document.
- Never trust role, permission, user ID, or school/tenant ID values supplied by the client without verifying them against the authenticated context.
- Every protected endpoint must enforce the appropriate authentication and authorization requirements.
- Tenant context must be derived from the authenticated user unless a privileged platform-level operation explicitly allows cross-school access.
- Parent/guardian access must be restricted to explicitly linked students.
- Teacher access must be restricted according to assigned classes, subjects, and permissions.
- Administrative and financial operations require explicit permissions.
- Never store plaintext passwords.
- Never expose access tokens, refresh credentials, secrets, or private authentication details in logs or API responses.

## API Routes / REST API

- Validate and parse request input before business logic runs.
- Enforce authentication, authorization, and tenant isolation before protected mutations.
- Use versioned API paths where required by the project contract.
- Return consistent and predictable response and error shapes.
- Use appropriate HTTP status codes.
- Use pagination, filtering, sorting, and search for large datasets.
- Do not return fields the caller is not authorized to see.
- Use idempotent patterns where repeated requests could otherwise create duplicate records or financial operations.
- Use conflict responses for duplicate or state-conflicting operations where appropriate.
- API contracts must remain synchronized with frontend types and documentation.
- Document externally consumed endpoints with OpenAPI/Swagger.

## Database and Data

- PostgreSQL is the authoritative persistent data store.
- Database schema changes must be version-controlled through Flyway migrations.
- Every school-owned entity must have a valid tenant/school relationship.
- Tenant-scoped queries must enforce school isolation at the repository/service level.
- Use foreign keys and appropriate constraints to preserve relational integrity.
- Use unique constraints carefully and include tenant scope where uniqueness is school-specific.
- Use indexes for frequently queried fields and important foreign keys where appropriate.
- Avoid storing duplicated derived values unless there is a documented performance or historical requirement.
- Preserve historical academic and financial records.
- Do not hard-delete critical historical records through routine CRUD operations when archival or controlled deletion is more appropriate.
- Use database transactions for financial and other multi-record operations requiring atomicity.
- Store timestamps consistently and handle timezone/display requirements explicitly.
- Use appropriate numeric types for financial amounts; never use floating-point types for monetary persistence.
- Avoid N+1 queries and loading entire tables into application memory.

## Data and Storage

- **PostgreSQL**: Authoritative metadata, relationships, academic records, student/staff data, attendance, grades, invoices, payments, permissions, and audit records.
- **Object/File Storage**: Student and staff photos, documents, report cards, receipts, attachments, and other binary assets.
- **Client Storage**: Only appropriate UI state, preferences, temporary drafts, and explicitly designed offline data.
- Large binary files must not be stored directly in ordinary database fields unless explicitly required.
- Database records should store secure file identifiers/paths and relevant metadata.
- File access must respect school/tenant and user permissions.
- Validate file type, size, and upload permissions before accepting files.
- Never trust client-provided filenames or MIME types as the sole security check.

## School Management Domain Rules

- Academic records must retain their academic-year, term, enrollment, class, section, and subject context where applicable.
- A student may have multiple enrollment records across academic years while maintaining one appropriate student identity.
- Attendance must reference the correct student, date, academic context, and class/section.
- Assessment and examination results must use the grading configuration applicable to their academic context.
- Published results must not be silently overwritten; corrections require an authorized workflow.
- Fee payments must be associated with the correct student and financial record and must preserve transaction history.
- Financial balances must be derived consistently from authoritative financial records.
- Timetable operations must prevent or explicitly handle teacher, class, section, subject, and classroom conflicts.
- Parent/guardian relationships must be explicit rather than inferred from arbitrary identifiers.
- Status values such as Active, Inactive, Draft, Published, Paid, Pending, Absent, and Late must come from defined domain states rather than arbitrary strings.

## Error Handling and Logging

- Use centralized error handling for API failures.
- Return safe, user-appropriate error messages while preserving detailed diagnostics in server logs where appropriate.
- Never expose stack traces, database errors, SQL statements, secrets, or internal implementation details to end users.
- Log authentication failures, important administrative actions, financial mutations, and other security-relevant events according to the audit policy.
- Do not log passwords, JWTs, refresh tokens, payment credentials, or unnecessary sensitive personal information.
- Error messages must help users recover when possible.

## Testing

- New business-critical functionality must include automated tests appropriate to its layer.
- Unit-test important business rules and calculations.
- Integration-test database interactions, authentication, authorization, and critical workflows.
- End-to-end test major user journeys such as login, student enrollment, attendance, grading, fee payment, and role-restricted access.
- Test tenant isolation explicitly.
- Test permission boundaries, not only successful flows.
- Test validation failures and important edge cases.
- Financial calculations and grade calculations require deterministic tests.
- Do not disable or weaken tests simply to make a feature pass.
- Fix the underlying behavior when tests expose a defect.

## File Organization

- `frontend/` — Next.js application, routes, layouts, pages, UI composition, client state, and frontend data access.
- `frontend/components/ui/` — Shared shadcn/ui-based primitives and reusable design-system components.
- `frontend/components/` — Feature and domain components composed from shared UI primitives.
- `frontend/lib/` — Frontend utilities, API clients, schemas, constants, and shared helpers.
- `frontend/features/` — Feature-specific frontend modules when the project structure uses feature-based organization.
- `backend/` — Spring Boot application.
- `backend/api/` — REST controllers, request DTOs, response DTOs, and API-level concerns.
- `backend/application/` — Application services and use cases.
- `backend/domain/` — Domain models, business concepts, and domain rules.
- `backend/infrastructure/` — Persistence, external integrations, file storage, notifications, and technical implementations.
- `backend/repository/` — Spring Data repositories and explicit persistence queries where applicable.
- `backend/config/` — Security, application, database, OpenAPI, and infrastructure configuration.
- `database/migrations/` — Flyway migration scripts.
- `docs/` — Project specifications, architecture, workflows, database design, UI context, API contracts, and AI-agent instructions.
- `tests/` — Shared test resources and end-to-end test organization where applicable.

## AI Agent Development Rules

- Read `project-overview.md`, `architecture.md`, `ui-context.md`, and this document before implementing features.
- Treat those documents as implementation constraints, not optional suggestions.
- Before changing existing code, inspect the relevant module, dependencies, data flow, and tests.
- Do not invent requirements when the specification is silent; identify the gap and follow the project's documented decision process.
- Do not create duplicate components, services, tables, endpoints, types, or utilities when an existing implementation serves the same responsibility.
- Implement features incrementally and keep each change focused.
- After changes, run relevant type checks, linting, tests, and build validation.
- Do not mark a feature complete when only the UI exists if the requirement includes backend, database, authorization, validation, or persistence.
- Do not bypass authentication, authorization, validation, tenant isolation, or tests to make development faster.
- Preserve existing UI patterns and API contracts unless the specification explicitly changes them.
- When a requirement affects multiple layers, update all affected contracts and implementations consistently.
- Document significant architectural decisions rather than encoding unexplained workarounds.
