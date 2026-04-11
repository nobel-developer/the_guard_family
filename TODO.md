# SuperAdmin Panel Completion Plan

**Status**: 14/19 steps complete (74%) — AdminManagement fully wired, superadmin auth fixed.

## Current Progress (from prior TODO)
- [x] DB schema: `admins_extended.sql` + `activity_log`
- [x] Backend: `/api/superadmin` routes (CRUD admins, activity, sessions)
- [x] Frontend: SuperAdmin.jsx dashboard + AdminManagement.jsx tab
- [x] Partial perms in CMSContent/Admin.jsx

## Remaining Steps

### Phase 1: Permissions & Contexts (3 steps)
1. [x] Update `src/contexts/AdminContext.jsx` — Drill permissions to children
2. [x] Update `backend/routes/cms.js` — Granular `requireCmsPermission`
3. [ ] Fix `src/pages/Admin.jsx` + `CMSContent.jsx` — Hide sections by perms

### Phase 2: Backend Security Proxies (4 steps)
4. [x] Created `backend/routes/library.js` — Proxy library_items CRUD
5. [x] Created `backend/routes/opportunities.js` — Proxy opportunities CRUD
6. [x] Updated SuperAdmin.jsx + CMSContent.jsx — Library/Opportunities use secure API proxies
7. [x] Updated `backend/server.js` — Mounted /api/library + /api/opportunities routes

### Phase 3: Full AdminManagement Features (4 steps)
8. [x] Implement activity log table in AdminManagement (fetch/clear/export)
9. [x] Implement session control (list/force-logout)
10. [x] Hook up permissions toggles → backend PATCH
11. [x] Add modals (edit admin, confirm delete)

### Phase 4: Data Migration & Security (3 steps)
12. [ ] Migrate localStorage CMS → Supabase `site_content` table + API
13. [ ] Make Supabase anon key read-only (backend service_role for writes)
14. [ ] Add rate limiting to admin routes

### Phase 5: Testing & Polish (5 steps)
15. [ ] Manual Supabase migration (admins_extended.sql)
16. [ ] End-to-end test: Add admin → perms → CMS access → logs
17. [ ] Error handling: Loading/error states, toasts
18. [ ] Mobile: Test sidebar/tabs responsiveness
19. [ ] Complete → `attempt_completion`

**Next Step**: Fix Admin.jsx + CMSContent.jsx to hide sections by perms (step 3)
