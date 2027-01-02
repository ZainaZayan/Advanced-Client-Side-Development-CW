# Study 5: how the module teaches it

Every lecture, tutorial and example project in the ACS folder (23 files), and how each taught method maps to the brief. This is the reference for writing code in this project. When there is a choice, use the taught method, unless the brief asks for something else.

**Order of authority:** the brief, then the taught method, then anything else.

---

## 1. The method in one page

| Area | Taught method | Source |
|---|---|---|
| Project | `npm create vite@latest`, React, TypeScript | Week 02 |
| Components | Function components, props typed with an `interface`, `export default` | Week 02, Lecture 2 |
| Layers | Service, then hook, then page, then component. One job each | Week 03, Tutorial 03 |
| Types | One file per type in `src/types/`. A separate DTO type for create and update, without server-generated fields | Weeks 03, 05 |
| HTTP | `fetch` inside a shared `request<T>()` helper with an `ApiError` class. Always check `response.ok` | Week 05 guide |
| Services | An object per resource: `list`, `get`, `create`, `update`, `remove` | Week 05 guide |
| Server state | TanStack Query: `useQuery`, `useMutation`, central `queryKeys`, `invalidateQueries` after a change | Week 08 |
| Shared client state | Zustand store with state and named actions, read through selectors | Week 08 |
| Session | `AuthContext` with a `useAuth()` hook | JWT lecture, Week 08 |
| Local state | `useState` for anything one component owns | Weeks 02, 08 |
| Forms | React Hook Form, Zod schema, `zodResolver`, `mode: "onTouched"`, one form shared by create and edit | Week 05 |
| Simple forms | `useState` with `value` and `onChange` (login) | Week 05, example project |
| Routing | React Router, nested routes in `AppLayout` with `Outlet`, `NavLink`, `:id`, `*` for not found | Week 05 |
| Protected routes | `RequireAuth` wrapper that redirects to `/login` and remembers the destination | JWT lecture, example project |
| Styling | Bootstrap 5 imported from npm, plus a small `App.css`. Menus controlled by React, not Bootstrap's JavaScript | Lecture 4, example project |
| Testing | Vitest, React Testing Library, `user-event`, `jest-dom`, `happy-dom`. Test first | React Testing, Vitest notes |
| Linting | ESLint with TypeScript, React Hooks and React Refresh rules | Example project |
| Deployment | `gh-pages` package, `HashRouter` | GitHub guide |

---

## 2. Notes on each source

### Lecture 1, How the web works
- Clients request, servers respond over HTTP. Status codes: 200, 301, 403, 404, 500.
- A traditional site builds pages on the server. An SPA loads once, and React provides the view.
- A DTO sends only what the client needs, so internal or sensitive fields such as a password hash are not exposed.
- Cookie, session and JWT are three ways to remember a signed-in user.

### Lecture 2, Modern React and TypeScript
- Components, JSX, props (read-only, parent to child), state (owned by the component), events. Flow: action, handler, state change, re-render.
- Lists use `.map()` with a `key`. Conditional rendering uses a ternary.
- Modern JavaScript, shown mostly in pictures:
  - `let` and `const` are block scoped; `var` is not
  - arrow functions and implicit return
  - template literals
  - assigning an array copies the reference, so `[...arr]` is needed for a copy
  - rest parameters gather extra arguments; spread breaks an array apart
  - destructuring arrays and objects
  - `map` transforms, `filter` removes, `reduce` combines
  - a Promise is fulfilled or rejected later
- TypeScript catches mistakes early and makes component contracts clear. State is typed as `useState<Event[]>([])`.

### Week 02 tutorial, Application shell
- Structure: `components/`, `pages/`, `App.tsx`, `main.tsx`, `index.css`.
- First components: `Navbar`, `Footer`, `EventCard`, `TicketCounter`. First pages: `Home`, `Events`, `Login`, `Register`.

### Week 03 lecture and Tutorial 03 recording, Consuming REST APIs
- `fetch` returns a Promise and rejects only on network failure. A 404 or 500 still resolves, so check `response.ok` and throw.
- **The four UI states: loading, success, error, empty.** An empty result is not an error.
- `useEffect` with `[]` runs once on mount; leaving the array out causes a fetch loop. The effect callback cannot be `async`, so define an async function inside it.
- Service knows URLs and HTTP. Hook knows state and loading. Component knows JSX. "Swap fetch for TanStack Query in Week 08, only the hook changes."
- Build order shown in the recording: the type first, then the service, then the hook with `try`, `catch` and `finally`, then the page with an early return for loading, error and empty.
- `.ts` for files without markup, `.tsx` for files with it. The card receives only the fields it needs.
- CORS matters only when the frontend and the API are on different origins. Our JSON file is on the same origin.

### Lecture 4, HTML5 and CSS3
- Semantic elements: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `figcaption`, `details`, `summary`, `time`, `progress`, `meter`, `mark`.
- `<html lang="en">`, UTF-8, viewport tag and a meaningful `<title>`.
- Core CSS: fonts, colours, text effects, backgrounds, shadows, gradients, attribute selectors.

### Lecture 4, Bootstrap, and the Week 4 tutorial
- Containers, colours, the 12-column grid (`col-sm-4`), tables, alerts, buttons, cards, and utilities for spacing, flex and display.
- Mobile first. Customise by overriding variables and adding CSS. Use Bootstrap inside semantic elements, with ARIA only where needed and enough contrast.
- Images: optimise, use `srcset`, and `loading="lazy"`.
- Week 4 task: a product page with cards in a grid, working category buttons, a closable alert that does not make the layout jump, a table and a footer.
- The slides say Bootstrap 5 needs jQuery. It does not; that was Bootstrap 4. The example project uses neither jQuery nor Bootstrap's JavaScript.

### Week 05 lecture and Campus Event Frontend guide, Routing, forms and CRUD
- URLs name resources: `/events`, `/events/42`, `/events/42/edit`.
- Route parameters are strings. Convert and validate them.
- `Link` when the user chooses a destination, `navigate()` after an action succeeds. No plain anchors for internal links.
- **Tell apart:** route not found, record not found, loading, and request failed. Always give a way back.
- Controlled input: React state is the source of truth.
- Validation types: required after trimming, format, range, cross-field. Messages explain how to fix the problem and do not rely on colour alone. Labels and errors are connected to their fields.
- Create: validate, send, show the result, navigate. Edit: load the record first, then the same.
- Delete: confirm, prevent repeat clicks, handle failure, update the interface only after success.
- Common mistakes: trusting `fetch` to reject, navigating before success, no loading state, no protection from double submission, URLs repeated in components.
- "The best architecture is the simplest one that makes the current requirements clear and maintainable."

### JWT lecture, Authentication and protected routes
- Authentication is who you are. Authorisation is what you can do.
- A JWT is `header.payload.signature`. It is encoded, not encrypted, so it must not hold secrets. Claims include `sub`, `email`, `role` and `exp`.
- **CampusEvents keeps the login response in `localStorage`** under one key, described as a teaching choice, not a production recommendation.
- `AuthContext` holds shared session state, login and logout, and restores the session on start.
- `ProtectedRoute`: while loading show a spinner, if not signed in `<Navigate to="/login" replace />`, otherwise the page.
- Logout removes the stored response, clears the user and goes to the login page.
- 401 means not signed in. 403 means signed in but not allowed.
- Decoding a token is not verifying it, and hiding a button is not security.

### Week 08 lecture and tutorial, State management
- **Ask who owns the data.** One component: `useState`. Several components, frontend-owned: Zustand. Backend-owned: TanStack Query. Signed-in user: `AuthContext`.
- `QueryClient` defaults: `staleTime: 30_000`, `retry: 1`, `refetchOnWindowFocus: false`.
- Query keys live in `hooks/queryKeys.ts`: `["events"]` for the list, `["events", id]` for one record.
- After create, invalidate the list. After update, invalidate the list and the detail. After delete, invalidate the list and remove the detail.
- Use `isPending` to disable the button and change its text.
- Zustand actions return new objects and never mutate. Components use one selector per value.
- Never keep the same server data in both Zustand and TanStack Query.
- Clear the query cache on login and logout, and decide whether the Zustand store should also be cleared.

### Lecture 8, Responsive, accessible and modern UI
- Relative units, `max-width`, flexible images, mobile-first media queries. Breakpoints at 576, 768, 992 and 1200 px.
- Keep selectors shallow, avoid `!important`, put shared colours and spacing in CSS custom properties.
- Every control works by keyboard, with visible `:focus-visible`. Errors linked with `aria-describedby`.
- Contrast of 4.5:1 for normal text, 3:1 for large text. Meaningful images get `alt` text; decorative ones get `alt=""`.
- Native elements before ARIA. Respect `prefers-reduced-motion`. Announce changes with `aria-live`.
- In dialogs, keep focus inside and return it to the trigger on closing.
- Loading, empty, error, hover, focus and disabled states are part of the design.

### Lecture 9, Web security
- XSS injects scripts into pages; CSRF tricks a signed-in user into sending a request.
- Avoid `dangerouslySetInnerHTML`. If HTML must be shown, sanitise it with DOMPurify. Plain JSX text is escaped by React.
- `localStorage` is listed as vulnerable for tokens, and HttpOnly cookies as better practice.
- Use `StrictMode`. Keep configuration and secrets out of public repositories. Avoid inline styles and scripts where possible.

### React 05, React Testing and Vitest notes
- Test-driven development: red (write a failing test), green (make it pass), refactor.
- **RITE tests:** readable, isolated, thorough, explicit.
- Unit tests cover one module; integration tests cover several together.
- Pattern: `describe`, `it`, `render`, `screen`, `userEvent.setup()`, `expect(...).toBeInTheDocument()`.
- Configuration: `globals: true`, `environment: 'happy-dom'`, a `setupTests` file importing `jest-dom`. Tests sit beside the component as `Name.test.tsx`.

### GitHub and GitHub Pages guide
- Install `gh-pages`, add `predeploy` and `deploy` scripts, then select the `gh-pages` branch in Settings, Pages.
- Use `HashRouter`, because Pages does not support `BrowserRouter` routes.
- The repository must be public on a free account. The first deployment can take up to 30 minutes.

### Week 12 lecture, Professional React development
- Three kinds of component: **UI primitives** (Button, Input, Modal, Spinner) that know nothing about the domain, **domain components** (EventCard), and **pages** that put them together.
- Custom hooks reuse behaviour, not markup, and have one concern each. Do not wrap a single `useState` in a hook.
- Do not build an abstraction before there is a repeated need.
- `VITE_` variables are public, so never put secrets in them.
- Measure before optimising. Lazy-load routes only where it helps.
- Dialogs: move focus in, keep it in, return it, support Escape.
- Quality gates: build, types, lint, user flows, security, accessibility, responsive layout, evidence.

### Example projects, `requiredFiles.zip` and `campus frontend.zip`
- The first is the Week 05 to 07 stage using `useEffect` hooks. The second is the Week 08 stage using TanStack Query, Zustand, `usePagination` and `Pagination`.
- They show the final shape of every taught pattern, and are the main guide for our structure. The code itself must not be presented as our own (brief, section 10).

---

## 3. Cross-check against the brief

### Where they agree
TypeScript, React Router, Zustand, `HashRouter`, Vitest, React Testing Library, GitHub Pages, a service layer, and loading, error and empty states are all both taught and requested. TanStack Query, custom hooks, pagination, and React Hook Form with Zod are taught and listed as recommended extensions.

### Where the brief needs more than the taught example

| Taught example | The brief | What we do |
|---|---|---|
| `register()` gives uncontrolled inputs | Controlled inputs throughout | Keep React Hook Form and Zod, but use `Controller` |
| Submit disabled only while saving | Disabled for invalid forms | Also use `formState.isValid` |
| Errors are not linked to inputs in `EventForm` | Accessibility at the top band | `aria-describedby` and `aria-invalid`, as taught in Lecture 8 and Week 12 |
| `Register` page labels have no `htmlFor` | 1 mark lost per unlabelled input | Every input gets an `id` and a linked label |
| `BrowserRouter` in lectures | Must work on GitHub Pages | `HashRouter`, as in the GitHub guide |
| Real ASP.NET Core API | JSON file in `public/`, no backend | The service reads the JSON with `fetch`, then keeps changes in memory behind the same functions |
| `gh-pages -d build` | Vite project | `gh-pages -d dist`, and `base` in `vite.config.ts` |
| `vitest` as the test script | `npm test` must run and pass | `vitest run`, with `test:watch` for development |
| JavaScript test setup | TypeScript project | The same configuration in TypeScript |
| `console.log` calls on login | No console errors, clean code | No logging of session details |
| `stores/` folder | Names `store/` as an example | `store/` |
| `window.confirm` for delete | Delete asks for confirmation | A confirmation dialog, following the Week 12 dialog rules. It is also a reusable component |
| Plain "Loading" text | Loading indicators | A shared spinner component with status text |

### Session state and Zustand
The module keeps the signed-in user in `AuthContext`, and the brief asks for global state in Zustand. Both are satisfied: the session follows the taught `AuthContext`, and favourites, which are shared client state, live in Zustand.

---

## 4. Tools, following this study

The student's rule, given on 31 December 2026, is to use the tools taught in the lectures and those asked for in the brief. This replaces the recommendations in docs/04-tools-study.md where they differ.

| No. | Decision | Tool |
|---|---|---|
| D3 | Styling | Bootstrap 5 with a small `App.css` |
| D4 | Server state | TanStack Query over a service layer |
| D5 | Forms | React Hook Form and Zod, with `Controller` |
| D6 | Token storage | `localStorage` through `AuthContext`, with its risks explained |
| D7 | Routing | `HashRouter` |
| D8 | Tests | Vitest, React Testing Library, `user-event`, `jest-dom`, `happy-dom` |
| D9 | Versions | Current releases, with TypeScript 6.0 as in the example project, because the ESLint TypeScript rules do not support version 7 yet |
| D10 | Deployment | `gh-pages` package |

These were installed together in a throwaway project. A controlled form with a disabled button, an inline error, a saved record and a refreshed list all worked in a test, and the lint and build passed.

One change to the approved data model: recipe `id` is a **number**, not a string, to match how the module defines and validates ids.

---

## 5. What is used beyond the lectures

Checked on 1 January 2027 by searching every lecture, tutorial and example project for each React, library and testing feature in the code. Anything not taught was replaced, apart from these:

| Used | Why it stays |
|---|---|
| `vi.spyOn` and fake timers in tests | The brief asks for tests of data and API flows. They let a test choose whether loading works, fails or is empty |
| `MemoryRouter` in tests | Lets a test open the app at one address |
| Changes kept in memory in `recipeService` | The brief asks for create, edit and delete with a JSON file and no backend |
| `document.title` in `usePageTitle` | Lecture 4 asks for a meaningful title on every page. In a single page app it has to change with the route |
| The HTML `<dialog>` element for "are you sure?" | The brief asks for a delete confirmation. Lecture 8 and Week 12 say a dialog must hold the keyboard focus, close with Escape and give the focus back. The browser does all three for this element, so there is less code to write |
| `aria-pressed` on the heart button | Tells screen reader users if a recipe is saved. The brief asks for ARIA where it is needed |
| Small pieces of plain JavaScript (`find`, `sort`, `setTimeout`) and CSS (`transform`, counters) | Part of the languages the brief asks for, not extra tools |

Moving focus after a page change uses a ref and `focus()`, as Lecture 8 advises. The heart and "Try again" buttons find the `main` element with `document.querySelector` instead, because the ref belongs to `AppLayout`.

One small difference from the Week 05 guide: `request()` shows the error number in its message, but does not pass the status on. If the whole JSON file was missing, its 404 would look like a missing recipe. Only the services set a status (401 or 404), as a server would.

The recipe form follows the Week 05 guide, with three small differences:

- `Controller` and not `register()`, because the brief asks for controlled inputs.
- The save button is off until the form is valid, because the brief asks for it. `setError('root.server')` also marks the form as not valid, so the button would stay off after a failed save. The save error is kept in `useState` instead, so people can press save again.
- The edit page shows the form only after the recipe has loaded, so `reset()` and `useMemo` are not needed.

Lecture 4 (Bootstrap, part 3) says to comment your code. Comments here are short, and say what a piece of code is for or why it is there. Lines that explain themselves have none.
