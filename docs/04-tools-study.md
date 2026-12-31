# Study 4: tools and approach (D3, D5 to D10)

> Superseded where it differs by section 4 of docs/05-taught-methods.md, which follows the tools taught in the module.

Each recommendation was checked against the brief, the lecture material and current documentation. The packages were also installed together in a throwaway project on 31 December 2026. That project is not part of this repository.

## Summary

| No. | Decision | Recommendation |
|---|---|---|
| D3 | Styling | Custom CSS with design tokens |
| D5 | Forms | `useState` with our own typed validation functions |
| D6 | Token storage | `sessionStorage`, with its risks explained |
| D7 | Routing on GitHub Pages | `HashRouter` |
| D8 | Test runner | Vitest with React Testing Library |
| D9 | Package versions | Current stable versions, listed below |
| D10 | Deployment method | GitHub Actions |

D4, server state, is left open until the Week 08 state management material has been read.

## D3. Styling

The brief accepts Bootstrap or custom CSS equally.

| Option | For | Against |
|---|---|---|
| Bootstrap | Taught, quick, responsive grid ready made; practice for the in-class test | Looks like the taught example; components and colours still need accessibility checks |
| Custom CSS | Shows CSS3 skill directly (LO1); follows Lecture 8 (tokens, Grid, mobile-first, visible focus); only the CSS we use | More to write, and we are responsible for every layout check |

Custom CSS is recommended as a judgement, not because the rubric rewards it. Bootstrap would be the better choice if time becomes short.

## D5. Forms

| Option | For | Against |
|---|---|---|
| `useState` with validation functions | Clearly controlled inputs, as Criterion 5 asks; validation functions are easy to test | More code, so shared field components are needed |
| React Hook Form and Zod | Listed as an optional extension; less code | Its `register` method uses uncontrolled inputs. Using `Controller` avoids that but removes much of the benefit |

## D6. Token storage

| Option | For | Against |
|---|---|---|
| Memory only | Not saved anywhere | Login is lost on every refresh |
| `sessionStorage` | Survives a refresh, cleared when the tab closes | Readable by any script on the page, so exposed to XSS |
| `localStorage` | Survives closing the browser; used in the JWT lecture | Same XSS exposure for longer; Lecture 9 gives it as the vulnerable example |
| HttpOnly cookie | Scripts cannot read it | Needs a server, which this project cannot have |

OWASP advises `sessionStorage` over `localStorage` when persistent storage is not needed, and warns that one XSS flaw can expose everything in either. The token here is simulated and protects nothing real, but the risk must still be explained for Criterion 6.

## D7. Routing

GitHub Pages only serves files that exist, so a normal route such as `/recipes/1` gives a 404 when opened directly or refreshed. `HashRouter` avoids this, and the brief and the deployment guide both name it. The cost is a `#` in the address. The alternative, a copied `404.html`, gives cleaner addresses but relies on a workaround.

## D8. Test runner

Vitest is taught in the module, accepted by the brief and shares Vite's configuration. Jest would need separate TypeScript and module setup. The `test` script will be `vitest run`, so that it finishes by itself. Choosing Vitest means documenting the tests and configuration in the README.

## D9. Versions tested together

| Package | Version |
|---|---|
| react, react-dom | 19.3.1 |
| typescript | 7.1.2 |
| vite | 8.4.6 |
| react-router-dom | 7.18.8 |
| zustand | 5.1.1 |
| vitest | 5.1.2 |
| @testing-library/react | 16.3.3 |
| @testing-library/user-event | 14.6.15 |
| @testing-library/jest-dom | 8.0.0 |
| happy-dom | 21.0.4 |
| oxlint | 1.100.0 |

Results from the throwaway project:

- Install reported no known vulnerabilities.
- Type check and production build succeeded.
- Two sample tests passed, covering loading, filtering and a protected redirect.
- In a real browser, using this repository's base path, the JSON file loaded, a dynamic route survived a refresh, the protected route redirected to login, and there were no console errors.

`oxlint` is the code checker that Vite's current React and TypeScript template includes.

**Node.js:** Vite and Vitest together need Node 22.12 or later in version 22, any version 24, or 26 and later. The README must say so, because an application that cannot be started from the README loses 3 marks.

## D10. Deployment method

| Option | For | Against |
|---|---|---|
| `gh-pages` package | Taught in the module | Run by hand, so the site can fall behind the code; the guide's `build` folder must be changed to `dist` |
| GitHub Actions | Recommended by Vite's documentation; can run the tests first; publishes from the exact commit pushed to `main` | One extra configuration file; differs from the module guide |

The brief says the marker may check that the site matches the submitted commit, which favours GitHub Actions.

## Sources

- Vite, deploying a static site: https://vite.dev/guide/static-deploy
- React Hook Form, get started: https://react-hook-form.com/get-started
- OWASP HTML5 Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html
- Module material: Lecture 8, Lecture 9, the JWT lecture, React Testing, GitHub and GitHub Pages
