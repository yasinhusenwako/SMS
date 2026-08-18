# Architecture Context

## Stack

| Layer | Technology | Role |
| --- | --- | --- |
| Frontend Framework | Next.js + TypeScript | Production web application framework, routing, server/client rendering, and application structure |
| UI | Tailwind CSS + shadcn/ui | Responsive design system and reusable interface components |
| Icons | Lucide React | Consistent application icons |
| State Management | Zustand | Client-side UI/application state where server state is not appropriate |
| Forms | React Hook Form + Zod | Form state, validation, and type-safe input schemas |
| Backend | Spring Boot | REST API, business logic, workflow enforcement, and application services |
| API Security | Spring Security + JWT | Authentication, authorization, role/permission enforcement, and protected API access |
| Database | PostgreSQL + Spring Data JPA | Relational persistence, transactions, relationships, and domain data |
| ORM | Hibernate / JPA | Object-relational mapping and persistence |
| Database Migrations | Flyway | Versioned and repeatable database schema migrations |
| File Storage | Object/File Storage | Student photos, staff photos, documents, report cards, receipts, and other uploaded files |
| Validation | Jakarta Validation + Zod | Backend and frontend validation |
| API Documentation | OpenAPI / Swagger | API contract and developer documentation |
| Charts | Recharts | Academic, attendance, enrollment, and financial analytics |
| Testing | JUnit + Spring Boot Test + Playwright | Backend/unit/integration testing and end-to-end application testing |
| Deployment | Containerized application | Consistent development, testing, staging, and production environments |

## System Boundaries

- `frontend/` — Owns the web UI, routing, layouts, dashboards, forms, client-side state, accessibility, responsive behavior, and API integration. It must not contain authoritative business rules that belong in the backend.
- `backend/` — Owns authentication, authorization, business rules, workflows, validation, transactions, reporting logic, and REST API endpoints.
- `backend/domain/` — Owns core school-management domain models and relationships such as schools, users, students, guardians, teachers, classes, sections, subjects, enrollment, attendance, assessments, examinations, fees, and payments.
- `backend/application/` — Owns use cases and application services that coordinate domain operations and enforce business workflows.
- `backend/infrastructure/` — Owns persistence implementations, external services, file storage, email/notification providers, and other technical integrations.
- `backend/api/` — Owns REST controllers, request/response DTOs, API validation, and API-level error handling.
- `database/migrations/` — Owns version-controlled database schema changes. Production schema changes must be introduced through migrations.
- `storage/` — Represents object/file storage for uploaded documents and media. Files must not be stored directly inside relational database records unless explicitly required.
- `docs/` — Owns project requirements, architecture decisions, workflows, database specifications, API contracts, UI/UX rules, and AI-agent development instructions.

## Storage Model

- **PostgreSQL Database**: Stores authoritative structured data including schools, users, roles, permissions, students, guardians, teachers, staff, academic years, terms, classes, sections, subjects, enrollments, attendance, assessments, examinations, grades, timetables, fee structures, invoices, payments, announcements, notifications, and audit records.
- **Object/File Storage**: Stores student/staff profile images, uploaded documents, report cards, receipts, attachments, and other binary assets. Database records should store secure file identifiers/paths and metadata rather than large binary files where practical.
- **Client Storage**: Stores only non-authoritative local UI state, preferences, temporary drafts, and carefully selected offline data where offline support is implemented. Sensitive authoritative data must not rely solely on browser storage.
- **Cache**: May be used for short-lived, non-authoritative data and performance optimization. Cached data must never bypass authorization or become the source of truth.

## Auth and Access Model

- Every user authenticates through the application authentication system and receives a secure authenticated session/token for API access.
- Spring Security validates JWTs and establishes the authenticated user's identity and authorities for protected API requests.
- Access control is role- and permission-based. Roles may include Super Admin, School Admin, Principal, Academic Coordinator, Teacher, Student, Parent/Guardian, Accountant, Librarian, HR/Staff, and Receptionist.
- Permissions should be granular enough to control operations such as viewing, creating, updating, deleting, approving, publishing, exporting, and managing specific modules.
- Every authenticated user belongs to a school/tenant context unless the account is a platform-level Super Admin.
- Every school-owned resource must be scoped to its `school_id`/tenant context.
- Users must never be able to access, modify, or infer another school's protected records by changing IDs, query parameters, request bodies, or URLs.
- Students and parents/guardians have restricted relationship-based access. A parent/guardian can access only students explicitly linked to their account.
- Teachers can access students, classes, subjects, attendance, assessments, and other resources only within their assigned academic responsibilities and permissions.
- Administrative and financial operations require explicit permissions and must be protected on the server; frontend visibility alone is not an authorization mechanism.
- Critical operations such as fee payment recording, grade publication, enrollment changes, and administrative changes should be auditable.

## Multi-Tenancy Model

- The architecture must be designed as multi-tenant ready from the beginning.
- `school` is the primary tenant boundary.
- School-owned entities must contain or inherit a clear school relationship.
- Repository queries and service-layer operations must enforce tenant scope.
- Tenant scope must be derived from the authenticated user's context rather than trusted solely from client-provided `school_id` values.
- Platform-level operations may explicitly operate across schools only when authorized by Super Admin permissions.
- Unique constraints should consider tenant scope where appropriate, such as student admission numbers, class names, section names, and internal identifiers.
- Cross-school data access must be impossible through normal school-level APIs.

## Domain Boundaries

The system is organized into independent but related modules:

- **Identity & Access** — users, roles, permissions, authentication, sessions, and audit logs.
- **School Administration** — school profile, settings, academic years, terms, departments, classrooms, and academic calendar.
- **Student Management** — student profiles, guardians, admissions, enrollment, and academic history.
- **Staff & Teacher Management** — staff profiles, teacher assignments, departments, and employment records.
- **Academic Management** — classes, sections, subjects, class-subject assignments, curriculum-related configuration, and academic structures.
- **Attendance** — student/staff attendance, statuses, summaries, and reports.
- **Assessment & Examination** — assessments, examinations, grading rules, scores, results, and report cards.
- **Timetable & Scheduling** — teacher, class, subject, and classroom schedules with conflict detection.
- **Finance** — fee structures, invoices, payments, discounts, scholarships, receipts, and balances.
- **Communication** — announcements, notifications, and authorized messaging.
- **Reporting & Analytics** — academic, attendance, enrollment, and financial reports.
- **Future Modules** — library, transport, inventory, HR/payroll, procurement, hostel, events, and external integrations.

Modules should communicate through explicit application services and APIs rather than tightly coupling unrelated domain logic.

## Core Data Relationships

The architecture should preserve the following high-level relationships:

```text
School
 ├── Academic Years
 │    └── Terms
 ├── Classes
 │    └── Sections
 ├── Subjects
 ├── Teachers / Staff
 ├── Students
 │    └── Guardians
 ├── Enrollments
 │    └── Academic Year + Class + Section
 ├── Class Subjects
 │    └── Teacher + Subject + Class/Section
 ├── Attendance
 ├── Assessments / Examinations
 │    └── Scores / Results
 ├── Timetables
 ├── Fee Structures
 │    └── Invoices
 │         └── Payments
 └── Announcements / Notifications
```

Historical academic records must remain associated with the academic year and enrollment under which they were created.

## API Boundaries

- The frontend communicates with the backend through versioned REST APIs.
- Controllers must remain thin and delegate business operations to application/service layers.
- Request and response DTOs must be used at API boundaries rather than exposing persistence entities directly.
- API validation must occur before business operations are executed.
- Authorization must be enforced on the server for every protected endpoint.
- API responses should use consistent success, validation-error, authentication-error, authorization-error, not-found, conflict, and server-error structures.
- Pagination, filtering, sorting, and search should be implemented server-side for large datasets.
- Sensitive information must never be returned unless the authenticated user has explicit permission to access it.

## Business Workflow Principles

- Critical workflows must be enforced by the backend rather than relying on the UI.
- Enrollment changes must preserve academic history.
- Attendance records must be associated with the correct student, class/section, academic context, and date.
- Assessment and examination results must use the grading configuration applicable to the relevant academic context.
- Fee payments must be associated with the correct student/invoice and must preserve financial history.
- Financial records should use transactional operations so partial updates cannot leave inconsistent balances.
- Published academic results should not be silently overwritten; corrections should follow an authorized correction process.
- Destructive operations affecting historical records should generally be prevented or use controlled archival/soft-delete behavior where appropriate.

## Invariants

1. Tenant isolation is mandatory: a school-level user must never access another school's data.
2. Server-side authorization is authoritative; hiding UI elements is never sufficient to protect a resource.
3. Every school-owned record must have a valid school/tenant relationship.
4. Academic records must retain their academic-year and enrollment context.
5. Historical student, attendance, assessment, examination, and financial records must not be silently destroyed by routine CRUD operations.
6. Financial operations that modify balances must execute transactionally.
7. Published grades/results require appropriate authorization and must follow the defined correction process.
8. Parent/guardian access is limited to explicitly linked students.
9. Teachers can access academic data only within their assigned classes, subjects, or permissions.
10. Client-provided tenant identifiers must never be trusted as the sole basis for authorization.
11. Database schema changes must be version-controlled and applied through migrations.
12. Business rules must not be duplicated inconsistently across frontend and backend.
13. API contracts must remain explicit and versionable so frontend and backend changes can be coordinated safely.
14. Sensitive credentials, tokens, passwords, and private documents must never be exposed through logs, client-side code, or unauthorized API responses.
15. Modules should remain independently maintainable and must not introduce unnecessary circular dependencies.
16. Every critical administrative, academic, and financial mutation should be auditable.
17. Validation must exist at both API boundaries and domain/application layers where business rules require it.
18. The database is the authoritative source of truth for persistent school data; client-side state and caches must not override it.
