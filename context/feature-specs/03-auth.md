# Authentication Implementation Specification

Read `AGENTS.md` before starting.

## Goal

Implement authentication for the School Management System using Clerk. This includes sign-in, sign-up, user session management, and protected routes.

## Requirements

### Authentication Provider Setup

1. **Clerk Integration**
   - Clerk is already installed (`@clerk/nextjs@^7.9.1`)
   - Environment variables are configured in `.env`:
     - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
     - `CLERK_SECRET_KEY`
   - Configure Clerk providers in root layout
   - Set up middleware for route protection

### Protected Routes

2. **Route Protection**
   - All routes under `/(dashboard)/*` require authentication
   - Public routes:
     - `/sign-in` - Sign in page
     - `/sign-up` - Sign up page
     - `/` - Redirects to `/dashboard` if authenticated, otherwise to `/sign-in`
   - Protected routes redirect to `/sign-in` if not authenticated

### Authentication Pages

3. **Sign In Page** (`app/sign-in/[[...sign-in]]/page.tsx`)
   - Use Clerk's `<SignIn />` component
   - Centered layout with card design
   - School branding
   - Redirect to `/dashboard` after successful sign-in
   - Dark theme compatible

4. **Sign Up Page** (`app/sign-up/[[...sign-up]]/page.tsx`)
   - Use Clerk's `<SignUp />` component
   - Centered layout with card design
   - School branding
   - Redirect to `/dashboard` after successful sign-up
   - Dark theme compatible

### User Session Management

5. **User Button in Header**
   - Replace current user dropdown with Clerk's `<UserButton />`
   - Show user profile image
   - Include sign out option
   - Position in top-right header

6. **User Information Display**
   - Show current user name and role in header
   - Graceful loading states
   - Handle unauthenticated states

### Middleware Configuration

7. **Next.js Middleware** (`middleware.ts`)
   - Use Clerk's `clerkMiddleware`
   - Protect all dashboard routes
   - Allow public access to sign-in, sign-up, and static assets
   - Configure public routes properly

### Layout Updates

8. **Root Layout** (`app/layout.tsx`)
   - Wrap application with `<ClerkProvider>`
   - Maintain existing dark theme configuration
   - Preserve font configurations

9. **Dashboard Layout** (`app/(dashboard)/layout.tsx`)
   - Ensure authenticated user context is available
   - Show loading state while checking authentication

### Environment Configuration

10. **Environment Variables**
    - Already configured in `.env` (do not commit this file)
    - Add `.env.local` to `.gitignore` if not present
    - Document required environment variables in README

## Technical Implementation

### File Structure

```
app/
├── layout.tsx                          # ClerkProvider wrapper
├── page.tsx                            # Root redirect logic
├── middleware.ts                       # Route protection
├── sign-in/
│   └── [[...sign-in]]/
│       └── page.tsx                    # Sign in page
├── sign-up/
│   └── [[...sign-up]]/
│       └── page.tsx                    # Sign up page
└── (dashboard)/
    ├── layout.tsx                      # Protected layout
    └── ...                             # Protected pages

components/
└── layout/
    └── header.tsx                      # Updated with UserButton
```

### Clerk Configuration

**Appearance Customization:**
- Use Clerk's appearance prop to match dark theme
- Customize colors to match design tokens
- Ensure consistent branding

**Sign In/Up Configuration:**
- After sign-in URL: `/dashboard`
- After sign-up URL: `/dashboard`
- Sign-in URL: `/sign-in`
- Sign-up URL: `/sign-up`

## Implementation Checklist

- [ ] Update root layout with `<ClerkProvider>`
- [ ] Create middleware with route protection
- [ ] Create sign-in page with Clerk component
- [ ] Create sign-up page with Clerk component
- [ ] Update root page redirect logic
- [ ] Update header with `<UserButton />`
- [ ] Remove old user dropdown menu (keep other header elements)
- [ ] Style Clerk components to match dark theme
- [ ] Test sign-in flow
- [ ] Test sign-up flow
- [ ] Test protected route access
- [ ] Test sign-out functionality
- [ ] Verify authentication persistence
- [ ] Verify loading states
- [ ] Test mobile responsive behavior
- [ ] Verify TypeScript compilation
- [ ] Verify production build

## Success Criteria

- ✅ Unauthenticated users are redirected to sign-in page
- ✅ Users can sign up with email and password
- ✅ Users can sign in with email and password
- ✅ Authenticated users can access dashboard
- ✅ User information displays in header
- ✅ Users can sign out successfully
- ✅ Protected routes are inaccessible without authentication
- ✅ Authentication state persists across page reloads
- ✅ Clerk components match dark theme design
- ✅ Mobile responsive authentication pages
- ✅ No TypeScript errors
- ✅ Production build succeeds

## Future Enhancements (Not in Scope)

- Role-based authorization (after backend integration)
- Organization/school switching (multi-tenancy)
- SSO integration
- Magic link authentication
- Multi-factor authentication
- User profile management pages
- Custom authentication fields (student ID, teacher ID, etc.)

## Notes

- This implementation uses Clerk for authentication only
- Authorization (roles/permissions) will be implemented in a future phase
- School/tenant assignment will be handled after backend integration
- Keep authentication simple and follow Clerk best practices
- Preserve all existing layout and navigation functionality
- Do not break existing dashboard pages

## Troubleshooting

### Console Warnings/Errors

**CSP Warning: "script-src was not explicitly set"**
- **Cause**: Clerk loads external scripts for authentication
- **Impact**: None - informational only
- **Solution**: Can be suppressed with CSP headers in production if needed
- **Status**: Non-blocking, expected behavior

**"Cannot find menu item with id translate-page"**
- **Cause**: Clerk browser extension trying to inject translation feature
- **Impact**: None - does not affect functionality
- **Solution**: Disable Clerk browser extension or ignore the error
- **Status**: Non-blocking, browser extension conflict

### Common Issues

**Redirect Loop**
- Check environment variables are correctly set
- Ensure middleware.ts is not protecting public routes
- Verify NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is accessible client-side

**Authentication Not Persisting**
- Clear browser cookies and try again
- Check that cookies are enabled in browser
- Verify environment variables are loaded (check Network tab)

**Styling Issues**
- Clerk components use their own CSS
- Appearance customization has limitations
- Use `appearance` prop to override where possible
