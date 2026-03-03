# Thai Basil Restaurant

## Current State
- Full restaurant website with Hero, About, Menu, Gallery, Reviews, Contact, and Footer sections.
- Backend has MenuItem, Reservation, and Review types with admin-gated addMenuItem, updateMenuItem, markAsPopular calls.
- Admin is hard-coded as anonymous principal (2vxsx-fae) — no real auth.
- Menu items have: id, name, description, price, category, isPopular. No image field. No offers/discounts.
- Categories are hardcoded strings in the frontend; no backend-managed category list.
- No admin UI panel exists.

## Requested Changes (Diff)

### Add
- **Authorization component** for proper Internet Identity-based admin login.
- **Blob-storage component** for dish image uploads.
- `imageUrl` field on MenuItem (stored as blob-storage asset URL).
- `offer` field on MenuItem (optional discount text, e.g. "20% off today").
- Backend-managed `categories` list: admin can add/remove categories.
- `deleteMenuItem` backend function (admin only).
- `deleteCategory` backend function (admin only).
- Admin dashboard page (`/admin`) — accessible only after login:
  - Login/logout button using Internet Identity.
  - Category management: list categories, add new, delete.
  - Dish management table: list all dishes with edit/delete actions.
  - Add/Edit dish form: name, description, price, category (dropdown from backend list), image upload, offer text, isPopular toggle.
- Menu section on public site now shows dish images and offer badges when present.

### Modify
- `MenuItem` type in backend: add `imageUrl: Text` and `offer: Text` fields.
- `addMenuItem` and `updateMenuItem` signatures: include `imageUrl` and `offer` parameters.
- Public `MenuSection` component: render dish image and offer badge if available.
- `Navigation`: add subtle "Admin" link that opens the admin panel.

### Remove
- Hardcoded anonymous admin principal — replaced with proper authorization component check.

## Implementation Plan
1. Select `authorization` and `blob-storage` components.
2. Regenerate Motoko backend with updated MenuItem type (imageUrl, offer), updated add/update signatures, categories list CRUD, deleteMenuItem, deleteCategory, and authorization-based admin checks.
3. Frontend:
   - Wire authorization (login/logout) using the auth component hooks.
   - Create `AdminPage` component with:
     - Login gate (show login button if not authenticated as admin).
     - Category manager (list, add, delete).
     - Dish manager table (list all, delete).
     - Add/Edit dish modal with image upload via blob-storage.
   - Add `/admin` route in App.tsx (use simple hash-based routing or a state toggle).
   - Update `MenuSection` to show dish image thumbnails and offer badges.
   - Add "Admin" link in Navigation.
