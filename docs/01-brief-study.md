# Study 1: the brief and the choice of domain

Source: `2026_5COSC026W_CW1.pdf` (19 pages), plus the lecture and tutorial files listed in STATUS.md.

## What is being marked

Ten criteria, 10 marks each. This is what the top band asks for.

| Criterion | Needed for 10 |
|---|---|
| 1. Architecture and TypeScript | Six or more reusable components, logical folders, no inappropriate `any`, no console errors |
| 2. Data and service layer | All requests go through a service layer; loading, success, error and empty states |
| 3. Routing | Four or more routes, with a dynamic route, shared layout, protected route and not-found page, working on GitHub Pages |
| 4. CRUD | All four operations, immediate updates, delete confirmation, pre-filled edit form, errors handled per operation |
| 5. Forms | Controlled inputs throughout, four or more validation rules, field-level errors, submit disabled when invalid |
| 6. Authentication | Validated login, simulated token, redirect, logout, and an explanation of token storage and XSS risk |
| 7. State | Local and global state used appropriately, an organised Zustand store, justified server-state placement |
| 8. Responsive and accessible | Works at 375 px and 1280 px, Lighthouse accessibility 90 or more, labels, keyboard use |
| 9. Testing and quality | Five or more meaningful tests covering components and data flows, readable code |
| 10. Repository and documents | Ten or more meaningful commits, deployment, README, evidence PDF, reflection of 250 to 400 words |

Fixed constraints: JSON file in `public/` with at least 10 records, read with `fetch()` or an equivalent; Zustand for global state; React Testing Library; public GitHub Pages site; no `node_modules/` in the ZIP; evidence PDF under 10 MB. The user must be told that changes may be lost on refresh, unless persistence is added.

## Where copying the taught material would cost marks

| Taught example | Why it does not fit the brief |
|---|---|
| Event form uses React Hook Form's `register` | `register` gives uncontrolled inputs by default. Criterion 5 asks for controlled inputs throughout. |
| Event form disables submit only while saving | Criterion 5 asks for submit to be disabled for invalid forms. |
| Event form labels have no `htmlFor` | Criterion 8 deducts 1 mark for each input without an associated label. |
| `BrowserRouter` in the Week 05 guide | GitHub Pages cannot serve its sub-routes directly. The brief and the deployment guide both suggest `HashRouter`. |
| Deployment guide publishes the `build` folder | Vite builds to `dist`, and the brief requires the correct `base` path in the Vite configuration. |
| Lecture 9 stores the token in `localStorage` as the vulnerable example, while the JWT lecture uses it as a teaching choice | Either can be used, but the XSS risk must be discussed (criterion 6). |
| The testing notes use plain JavaScript | The project must be TypeScript, so the configuration needs converting. |

## Choosing the domain (D1)

Campus Events is not allowed. Another domain needed approval requested by 6 November 2026, so the choice is among the five listed.

The rubric does not favour a domain. The useful question is which one meets every top band naturally, with the least extra scope. The ratings below are judgements, not facts from the brief.

| Domain | Strengths | Weaknesses |
|---|---|---|
| Recipe Collection | One main record covers all of CRUD. Public browsing with sign-in to add or edit gives protected routes a clear reason. Favourites suit Zustand. Varied validation: title, servings, time, ingredients. Unlike the taught example. | A changing list of ingredients makes the form harder. Needs images with good alt text, or a design without photos. |
| Library Book Lending | Clear admin and member roles. Strong rules such as copies available and due dates. | Needs books and loans, so more scope. The brief uses books in its own examples, so it is likely to be a common choice. |
| Movie Watchlist | Clean split between the film catalogue (server state) and the watchlist (client state). | Create, edit and delete are less natural on a film catalogue. Poster images raise copyright questions. |
| Fitness Class Booking | Good date and capacity rules. | Very close to Campus Events, so it could look like adapted tutorial code. |
| Personal Task Manager | Simplest CRUD and forms. | Little public content, so public against protected routes is less meaningful. Less room to show depth. |

**Recommendation:** Recipe Collection. It reaches every top band with one main record type, and its main difficulty, the ingredient list, is good evidence of controlled forms.

**Runner-up:** Library Book Lending, if roles and business rules matter more than a smaller scope.
