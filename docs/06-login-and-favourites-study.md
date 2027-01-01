# Study 6: login, protected pages and favourites

What the brief and the lectures ask for on day 2, and how the app does it.

## What is needed

| Need | Source |
|---|---|
| Login form with validation | Brief, criterion 6 |
| Simulated token handled in one place | Brief, section 4 and criterion 6 |
| Protected pages send visitors to login | Brief, criterion 6; JWT lecture, slide 21 |
| Go back to the page they wanted after login | JWT lecture, slide 21 |
| Logout clears the session and goes to the login page | Brief, criterion 6; JWT lecture |
| Token stored in `localStorage` under one key | JWT lecture, slide 14 |
| Session shared through `AuthContext` | JWT lecture, slide 15; Week 08 |
| Login form uses `useState` | Example project |
| Token expiry | JWT lecture, slide 12; brief, section 6 (optional) |
| Shared client state in Zustand | Brief, criterion 7; Week 08 |

## How it works

1. `services/authService.ts` checks the demo account, makes a pretend token that lasts two hours, and is the only file that touches `localStorage`.
2. `context/AuthProvider.tsx` keeps the session in state, restores it when the app starts, and logs out when the token expires.
3. `components/RequireAuth.tsx` wraps protected routes. Visitors go to `/login`, and the page they wanted is remembered.
4. `store/favouritesStore.ts` holds the ids of saved recipes. Only ids are kept, so the recipes themselves stay in TanStack Query and nothing is stored twice.
5. Favourites are cleared on logout, so the next person on the same computer does not see them.
6. After logging out, the login page says "You are logged out." `AuthProvider` keeps this in `useState` as `justLoggedOut`, and opening any other page clears it.

## Differences from the lecture

- **No loading state while restoring the session.** Reading `localStorage` is instant, so there is nothing to wait for.
- **The query cache is not cleared on login or logout.** The lecture does this because its data depends on the user. Here, every visitor sees the same recipes.
- **One kind of user.** The brief does not ask for roles.

## Where each kind of state lives

| State | Place | Why |
|---|---|---|
| Recipes | TanStack Query | They come from outside the app and need loading, caching and refetching |
| Logged-in user | `AuthContext` | The whole app needs it, and it changes rarely |
| Favourites | Zustand | Shared by the cards, recipe page, menu and favourites page, and owned by the app |
| Form fields, open menu, closed notice | `useState` | Only one component uses them |

## Security

The login is a simulation and does not protect anything real.

- **The password check runs in the browser.** Anyone can read the code, see the demo password, or skip the check. A real app must check passwords and permissions on a server.
- **`localStorage` can be read by any script on the page.** If an attacker got a script to run here (XSS), it could copy the token and use it until it expires. The lecture uses `localStorage` as a teaching choice, and so does this app, because it keeps people logged in after a refresh.
- **What reduces the risk here:** React escapes text, the app never uses `dangerouslySetInnerHTML`, the token is fake, it ends after two hours, and the password is never stored.
- **What a real app should do:** keep the token in an `HttpOnly`, `Secure`, `SameSite` cookie that scripts cannot read, protect against CSRF, and check every request on the server.
- **Protected routes only hide pages.** They make the app easier to use, but they are not security.
