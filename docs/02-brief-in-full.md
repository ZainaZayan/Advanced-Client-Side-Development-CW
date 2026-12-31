# Study 2: the brief in full, and how to earn 100

Source: `2026_5COSC026W_CW1.pdf`, 19 pages. Page numbers are in brackets so anything here can be checked.

- **Part A** records every requirement in the brief, section by section.
- **Part B** records the marking scheme, criterion by criterion.
- **Part C** is our own analysis: five passes through the marking scheme, each asking a different question.
- **Part D** is the checklist to mark ourselves against before submitting.

Parts A and B are the brief's content. Parts C and D are our reading of it, so check them against the brief if in doubt.

---

# Part A. The brief

## A1. Front page and key facts [1 to 3]

| Item | Detail |
|---|---|
| University | University of Westminster, School of Electronics and Computer Science |
| Module | 5COSC026W Advanced Client-Side Development, 2026/27 |
| Module leader | Ebad Majeed |
| Weighting | 60% |
| Qualifying mark | 30% (30 out of 100) |
| Description | Responsive web application (Single Page Application, SPA), React with TypeScript |
| Learning outcomes | LO1 to LO5, mapped to criteria in section 12 |
| Viva | May be called only if the authenticity of the work is in doubt. The front page says "see Section 14" |
| Handed out | 29 October 2026 |
| **Due** | **7 January 2027, 1:00 pm, on Blackboard** |
| Submission method | Electronic, through Blackboard. The link is provided close to the deadline |
| Written feedback | Completed marking rubric and provisional marks on Blackboard by 15 January 2027 |
| Feedback after a one-week extension (approved mitigating circumstances or a reasonable adjustment) | By 22 January 2027 |
| Verbal feedback | Optional, on request |
| Status of marks | Provisional until formally confirmed by the Assessment Board |

**Deliverable:** one ZIP file containing:

- (a) all source files: `src/`, `public/`, `package.json`, `vite.config.ts`, TypeScript config, `.gitignore`, `README.md`
- (b) `submission.txt` with the GitHub repository URL, deployed GitHub Pages URL and final commit hash
- (c) `StudentNumber_Evidence.pdf`, the evidence document

Remove `node_modules/` before zipping. Make sure `package.json` is present.

**BCS criteria met by this assignment [2]:**

- 2.1.1 Knowledge and understanding of facts, concepts, principles and theories
- 2.1.2 Use of such knowledge in modelling and design
- 2.1.3 Problem solving strategies
- 2.1.9 Knowledge of information security issues
- 2.2.1 Specify, design or construct computer-based systems

**Abbreviations [2, 3]:** SPA Single Page Application. CRUD Create, Read, Update, Delete. JSON JavaScript Object Notation. ARIA Accessible Rich Internet Applications. XSS Cross-Site Scripting. LO Learning Outcome. BB Blackboard. ICT In-Class Test. HTTP Hypertext Transfer Protocol. CSS Cascading Style Sheets. JSX JavaScript XML (React's syntax extension). TSX TypeScript XML. BCS British Computer Society.

## A2. Regulations and late work [3]

- Section 4 of the "How you study" guide for undergraduate students explains assessment, penalties, late submissions and what constitutes plagiarism.
- **Up to 24 hours or one working day late:** 10 marks deducted from the final mark. If the work obtains 40 to 49%, the mark is instead capped at the pass mark (40%).
- **More than 24 hours or one working day late:** a mark of zero, unless a Mitigating Circumstances claim has been submitted and accepted as valid.
- For illness or a personal crisis, a Mitigating Circumstances application must be made through the University's online system **before the deadline**. It must give the reason for late or non-submission, with relevant documentary evidence. The relevant Assessment Board decides whether the zero stands.
- Regulations website, as the link actually points: http://www.westminster.ac.uk/study/current-students/resources/academic-regulations (the printed text leaves out the hyphen in "current-students").

## A3. Section 1, Assessment overview [3]

- One ZIP: project source code, `submission.txt` (repository URL, deployed URL, final commit hash) and an evidence document in PDF format.
- Remove `node_modules/` before creating the ZIP.
- A Blackboard announcement nearer the submission date will confirm the upload location.
- Begin early and allow sufficient time for testing, deployment and submission.

## A4. Section 2, Aim [3, 4]

- Design and build a web application using React and TypeScript.
- It must read data from a JSON file and demonstrate CRUD functionality, simulated authentication, state management, routing, responsive design, accessibility, testing and deployment.
- It applies the module's concepts to a substantial **individual** project.
- Document the implementation decisions, provide evidence of the work and reflect on what was learned.
- Marked against ten criteria, 10 marks each, 100 in total.

## A5. Section 3, Project scenario [4]

Choose one: Library Book Lending, Fitness Class Booking, Personal Task Manager, Recipe Collection, Movie Watchlist.

- **Campus Events is not available**, because the taught content covered it.
- Another suitable domain could be proposed if it had sufficient scope. The proposal had to go to the Module Leader on the discussion board by **6 November 2026**, and approval must be obtained before proceeding. Later proposals may not be approved.

## A6. Section 4, Data and backend [4, 5]

A database or real backend API is not required, and should not be built. One or more JSON files in `public/` are used instead.

- Store the JSON file in `public/`, for example `public/data/books.json`.
- Retrieve data with `fetch()` or an equivalent HTTP client, as when communicating with an API.
- At least **ten records**, to support meaningful search, filtering or pagination.
- Create, update and delete work in client-side state. API requests may be simulated through a service layer that returns a Promise after a short delay.
- Loading, error and empty states where appropriate.
- A simulated login flow, a token concept, protected routes and logout.

**Static hosting:** GitHub Pages serves the JSON file as a static asset. The assessment is of client-side skills. Unless extra persistence is implemented, CRUD changes may be lost when the page is refreshed, and **the application should make this clear to the user**.

**Authentication:** it is simulated. Do not use real passwords, API keys or other confidential information. The documentation **must** explain the limitations of client-side authentication and the security implications of token storage.

**Server state:** the JSON file represents server state, meaning data external to the frontend. Any of these is acceptable at Level 5:

- TanStack Query, for caching and refetching
- A service layer with `useState`-based loading and error handling
- Zustand, for a unified store

What is assessed is whether state placement is appropriate, for example client state in Zustand and server state handled sensibly, not which library is chosen. **Explain and justify the approach.**

## A7. Section 5, Minimum required features [5, 6]

All fifteen must be demonstrated. Missing or incomplete features affect the relevant criteria.

| No. | Feature | Minimum |
|---|---|---|
| 1 | React and TypeScript | Functional components, typed props and typed state |
| 2 | Routing | At least three routes using React Router |
| 3 | Data consumption | Read data from the JSON file using `fetch()` or an equivalent |
| 4 | Loading and error states | Appropriate loading indicators and user-friendly error messages |
| 5 | CRUD operations | Create, read, update and delete at least one type of record |
| 6 | Forms and validation | Controlled inputs and at least three validation rules |
| 7 | Authentication | Simulated login, protected routes and logout |
| 8 | State management | Local state (`useState`) and global state (Zustand) |
| 9 | Responsive design | Mobile screens of about 375 px and laptop screens of about 1280 px |
| 10 | Accessibility | Semantic HTML, associated form labels, ARIA where needed, keyboard navigation |
| 11 | Reusable components | At least three, **each used in two or more places** |
| 12 | Testing | At least five unit/component tests using Jest or Vitest, with React Testing Library |
| 13 | GitHub repository | Meaningful commit history |
| 14 | Deployment | Publicly accessible GitHub Pages deployment |
| 15 | Documentation and evidence | Setup instructions, screenshots, feature explanations and reflection |

- **Bootstrap** is optional here and fully assessed in the ICT. Bootstrap or custom CSS are both acceptable for layout.
- **Jest or Vitest** are both accepted for LO4. **If Vitest is used, the tests and configuration must be documented in the README.**

## A8. Section 6, Recommended extensions [6]

Optional, and may demonstrate greater technical depth: TanStack Query for server-state management; custom hooks; pagination, search, filtering and sorting; React Hook Form and Zod for form validation; toast notifications; optimistic UI updates; error boundaries; lazy loading and code splitting; token-expiry handling.

They should support the quality of the implementation rather than replace required features. There is no penalty for choosing a different appropriate approach to an optional extension.

## A9. Section 7, GitHub repository [6, 7]

1. Public, or accessible to the module team if private.
2. At least ten meaningful commits documenting the development process **over time**.
3. A `.gitignore` that excludes `node_modules/` and build artefacts.
4. A `README.md` at the repository root.
5. No `node_modules/`, build output, or files containing real secrets or credentials.

**Commit messages** should describe the work completed. Good examples: "Add reusable BookCard component", "Implement form validation", "Add protected routes", "Fix GitHub Pages routing". Avoid "update", "fix", "more" and "final".

**Final commit hash:** put the full hash of the last commit before the deadline in `submission.txt`. Commits after the deadline are disregarded unless an extension has been approved. The marker may verify that the deployed site matches this commit.

## A10. Section 8, GitHub Pages deployment [7]

The application must be deployed to GitHub Pages at a public URL.

1. It must load without errors.
2. Navigation and routes must work correctly on the deployed site.
3. The Vite configuration must use the correct base path for the repository.
4. It must be usable on mobile and laptop screens.
5. The deployed URL must be in the README and `submission.txt`.

Use an appropriate routing strategy, such as `HashRouter` or a correctly configured alternative. Marks may be reduced if the site is unavailable, routes fail to load, or the deployed version does not reflect the submitted project.

## A11. Section 9, Submission [7 to 9]

A single ZIP through Blackboard, containing:

1. **`submission.txt`**: GitHub repository URL; live GitHub Pages URL; full commit hash of the last commit before the deadline.
2. **Source code**: `src/`, `public/`, `package.json`, `vite.config.ts`, TypeScript configuration files, `.gitignore`, `README.md`.
3. **`StudentNumber_Evidence.pdf`**, described in section 10.
4. **README**, containing:
   - Setup and installation instructions
   - Instructions for running the application
   - List of implemented features
   - Screenshots of key pages
   - Explanation of the JSON data structure
   - Deployed application URL
   - A reflection of 250 to 400 words

**Before creating the ZIP:**

1. Run the application locally with `npm run dev`.
2. Run the tests with `npm test` and confirm they pass.
3. Check the deployed application on mobile and laptop screen sizes.
4. Confirm the README and deployment URL are correct.
5. Remove `node_modules/` from the copy being submitted. It is unnecessary for marking and significantly increases the file size.
6. Create the ZIP with the required source files and documentation.
7. Upload it to Blackboard before the deadline.

**Suggested structure:**

```
StudentNumber_Coursework.zip
├── submission.txt
├── StudentNumber_Evidence.pdf
├── README.md
├── package.json
├── vite.config.ts
├── tsconfig.json
├── .gitignore
├── src/
└── public/
```

## A12. Section 10, Evidence document [9 to 11]

One PDF named `StudentNumber_Evidence.pdf`, inside the ZIP. Every section needs a short written explanation of the implementation **and** relevant screenshots. Screenshots alone are not sufficient. For anything not implemented, state "Not implemented" and briefly explain why.

**Cover page:** name, student ID, module code, chosen domain, repository URL, deployed URL, submission date.

| Section | Explain | Screenshots |
|---|---|---|
| 1. Project Overview | The application, chosen domain, project structure and JSON data file | Folder structure |
| 2. Components and Composition | Reusable components, how they are reused, how props and TypeScript types are applied | Representative screenshots |
| 3. Data Consumption and Service Layer | How JSON data is retrieved; how loading, error and empty states are handled | Relevant screenshots |
| 4. Routing and Navigation | Routes, shared layout, dynamic routes, protected routes, GitHub Pages routing strategy | Main routes and the not-found page |
| 5. CRUD Functionality | How Create, Read, Update and Delete work, and how the interface responds to changes | The operations and the delete confirmation |
| 6. Forms and Validation | Forms, validation rules, error messages, submit-button behaviour | Valid and invalid form states |
| 7. Authentication and Protected Routes | Login and logout flows, token handling, access restrictions; discuss security limitations | Relevant screenshots |
| 8. State Management | Which data is in local state and which in global state, with reasons | Relevant **code** screenshots |
| 9. Responsive Design | The responsive layout and the breakpoints used | About 375 px and 1280 px widths |
| 10. Accessibility | Semantic HTML, labels, ARIA attributes, keyboard navigation | Lighthouse accessibility report and a keyboard-focus screenshot |
| 11. Testing | The tests, what they cover, how they were run | Test files and passing `npm test` output |
| 12. GitHub Repository and Commit History | Repository structure, commit history, use of `.gitignore` | Repository, commit history and `.gitignore` file |
| 13. GitHub Pages Deployment | Deployment configuration, routing solution, issues resolved | Deployed application, a working sub-route, GitHub Pages settings |
| 14. Reflection | 250 to 400 words, see below | |

**The reflection covers:** what you built and why; technical challenges and how you addressed them; what you learned; what you would improve with more time; your token-storage choice and its security implications. The same text may be reused in the README and the PDF. No additional reflection is required.

**Rules for the PDF:**

1. Every section must contain a written explanation.
2. Screenshots must have captions explaining what they demonstrate.
3. Unimplemented features must be identified and briefly explained.
4. Do not reproduce large sections of source code.
5. Do not present tutorial code screenshots as your own work.
6. Do not include `node_modules/` or screenshots of that folder.
7. Keep the PDF below 10 MB.

## A13. Section 12, Learning outcomes [17, 18]

Ten criteria at 10 marks each, total 100. Qualifying mark 30/100.

| LO | Description | Assessed by |
|---|---|---|
| LO1 | HTML5, CSS3 and TypeScript | Criteria 1 and 8 through sustained development; ICT Sections A, C and D under time constraints |
| LO2 | React components, responsive accessible layout and Bootstrap | Criteria 1, 3 and 8 through sustained development; ICT Sections A, C and D under time constraints |
| LO3 | State, props and Zustand | Criteria 4, 5, 6 and 7; ICT Sections A, C and D |
| LO4 | Unit testing (Jest or Vitest), Git and GitHub Pages deployment | Criteria 9 and 10 |
| LO5 | Data consumption, service layer, authentication and token security | Criteria 2, 6 and 10; ICT Section E |

The "within a narrow time constraint" aspect of LO1 and LO2 is assessed in the ICT, not in this multi-week coursework, which assesses them through sustained development over several weeks. Bootstrap is named in the learning outcomes but is optional here because the ICT assesses it.

## A14. Sections 13 to 15, Checklist, plagiarism and support [18, 19]

The section 13 checklist is included in Part D.

- **Plagiarism:** all submitted work must be your own, except for material adapted from other sources that is clearly acknowledged.
- **Support:** weekly tutorials give guidance on the topics; the discussion board is the main channel for assessment questions; office hours are available for individual support. Questions about requirements or marking criteria should be raised on the discussion board before the deadline.

---

# Part B. The marking scheme [11 to 17]

## B0. How marks are given

- Out of 100, ten criteria of 10 marks each, whole-number marks only. Each criterion ends between 0 and 10.
- The marker selects the band that best reflects the **overall quality** of the work, then a whole number within it.
- A further deduction applies only to a **distinct issue** not already reflected in the band or penalised under another criterion. The same issue must not be penalised more than once.
- The marker considers both completion and quality: code readability, appropriate design decisions, error handling, accessibility, usability and **evidence of technical understanding**.

## B1. Architecture, Components and TypeScript

Assesses project configuration, folder structure, TypeScript discipline, component design, reusability, composition and quality of architecture.

| Marks | Descriptor |
|---|---|
| 10 | Vite, React and TypeScript configured correctly. Logical folders, for example `components/`, `pages/`, `services/`, `hooks/`, `types/` and `store/`. At least six reusable components with clear single responsibilities, well-typed props and deliberate composition. No inappropriate `any` types. No console errors. High code quality: readable, well-named and minimally duplicated. |
| 8–9 | Well organised. Four to five reusable components. Types mostly consistent. One or two `any` types in non-critical code. Minor warnings or inconsistencies. |
| 6–7 | Runs, but structure or typing is inconsistent. Two to three reusable components. Some duplication or overly complex components. |
| 4–5 | Basic setup works. Weak structure. Widespread `any` or missing types. Some runtime issues. |
| 1–3 | Significant structural, typing or runtime issues. Most code in one or two files. |
| 0 | Does not run or does not use TypeScript. |

Deductions: **−2** all files in the `src/` root. **−3** the application cannot be started using the README instructions.

## B2. Data Consumption and Service Layer

Assesses data retrieval, service-layer design and asynchronous state handling.

| Marks | Descriptor |
|---|---|
| 10 | A dedicated service layer abstracts **all** data requests. Loading, success, error and empty states handled correctly. Asynchronous code is clear, consistent and demonstrates deliberate error handling. |
| 8–9 | Service layer present, most requests abstracted. All states handled. Minor duplication. |
| 6–7 | Some requests abstracted, others inline. Loading or error states handled, but not both consistently. |
| 4–5 | Most requests made directly in UI components. Limited state handling. |
| 1–3 | Data retrieval works, but error handling and loading feedback are largely absent. |
| 0 | Data retrieval missing or broken. |

Deductions: **−2** inconsistent asynchronous handling or unhandled errors. **−1** JSON path duplicated unnecessarily.

## B3. Routing and Navigation

Assesses route structure, navigation and GitHub Pages compatibility.

| Marks | Descriptor |
|---|---|
| 10 | Four or more routes, including a dynamic route, shared layout, protected route and not-found page. Routing works on GitHub Pages. |
| 8–9 | Three or four routes with dynamic or protected routing and a shared layout. |
| 6–7 | Three routes; dynamic routing or layout consistency is limited. |
| 4–5 | Two routes with basic navigation. |
| 1–3 | Minimal or unreliable routing. |
| 0 | No working routing. |

Deduction: **−1** `<a href>` where React Router's `<Link>` should be used. Missing routes and deployment-related routing failures are judged in the band and not deducted a second time.

## B4. CRUD Functionality

Assesses Create, Read, Update and Delete operations.

| Marks | Descriptor |
|---|---|
| 10 | All four work correctly. Interface updates immediately. Delete asks for confirmation. Update forms pre-populated. Errors handled **per operation**. Strong usability, with clear feedback and no dead ends. |
| 8–9 | All four work, with minor user-experience gaps. |
| 6–7 | Three of the four implemented. |
| 4–5 | Two of the four implemented. |
| 1–3 | One implemented. |
| 0 | No working CRUD. |

Deductions: **−1** delete confirmation missing. **−1** update forms not pre-populated. **−1** changes need a manual page refresh to appear. Missing operations are not deducted separately, because the band reflects them.

## B5. Forms and Validation

Assesses controlled inputs, validation and user feedback.

| Marks | Descriptor |
|---|---|
| 10 | Controlled inputs **throughout**. At least four validation rules. Field-level error messages. Submit button appropriately disabled for invalid forms. Good user experience, with clear error language and sensible timing. |
| 8–9 | Controlled inputs. At least three validation rules. Clear error messages. |
| 6–7 | Controlled inputs. One or two validation rules. Generic error messages. |
| 4–5 | Inconsistent input control. Minimal validation. |
| 1–3 | Little or no meaningful validation. |
| 0 | Forms missing or unusable. |

Deductions: **−2** `alert()` instead of inline feedback. **−1** invalid submissions not appropriately disabled or prevented. Missing validation rules are not deducted separately, because the band reflects coverage.

## B6. Authentication and Protected Routes

Assesses simulated login/logout, token handling and route protection.

| Marks | Descriptor |
|---|---|
| 10 | Login form with validation. Simulated token handled appropriately. Protected routes redirect unauthorised users. Logout clears authentication state **and** redirects. Security limitations explained, including the token-storage choice and XSS risk. |
| 8–9 | Login, logout and route protection work, with minor limitations. |
| 6–7 | Login works, but protection or logout is incomplete. |
| 4–5 | Login exists, but route protection is weak. |
| 1–3 | Basic login UI without meaningful access control. |
| 0 | No authentication functionality. |

Deduction: **−1** insecure token storage used without discussing its risks. Missing route protection, incomplete logout or missing login validation is not penalised again once it has informed the band. Token-storage security is assessed here only, not in Criterion 9 or 10.

## B7. State Management

Assesses appropriate use of local and global state.

| Marks | Descriptor |
|---|---|
| 10 | Local and global state used appropriately. The Zustand store is organised, actions are clearly named, and server-state placement (fetching and caching, TanStack Query or Zustand) is deliberate **and justified**. |
| 8–9 | Used effectively, with minor inconsistencies. |
| 6–7 | Global state present but used inconsistently. |
| 4–5 | Basic state management, or global state overused. |
| 1–3 | Managed inconsistently, with excessive prop drilling. |
| 0 | No meaningful state management. |

Deduction: **−1** global state used unnecessarily for local UI concerns, such as whether a modal is open. Prop drilling is assessed here only, not in Criterion 1.

## B8. Responsive Design and Accessibility

Assesses responsiveness at about 375 px and 1280 px, and accessibility.

**Lighthouse:** run it in Chrome DevTools with the **Mobile** preset on the **Home page** and **one List page**, and put screenshots of the results in the evidence document. It is one input to marking. The band reflects both the score and the observed layout quality.

| Marks | Descriptor |
|---|---|
| 10 | Works well at about 375 px and 1280 px, no significant overflow. Semantic HTML, associated labels, ARIA where needed and keyboard navigation implemented. Lighthouse accessibility at least 90. Both responsiveness and accessibility are strong. |
| 8–9 | Works well at both sizes with minor issues. Lighthouse accessibility 80–89. |
| 6–7 | Works well at one size, with minor issues at the other. Lighthouse accessibility 70–79. |
| 4–5 | Noticeable responsive or accessibility problems. Lighthouse accessibility 60–69. |
| 1–3 | Major layout problems, especially on mobile, and limited accessibility support. |
| 0 | Not meaningfully responsive. |

Deductions: **−3** significant mobile layout problems, such as horizontal scrolling or overlapping elements. **−1 each** input without an associated `<label>`. **−1 each** clickable `<div>` where a `<button>` is appropriate. **−1 each** image missing an appropriate `alt` attribute.

Band interaction rule: if Lighthouse is at least 90 but the mobile layout is visibly broken, the band reflects the weaker aspect. The two are assessed together, not in isolation. A defect already reflected in the band is not deducted separately.

## B9. Testing and Code Quality

Assesses unit/component testing, code readability and quality of implementation.

| Marks | Descriptor |
|---|---|
| 10 | Five or more meaningful tests pass, covering components **and** relevant data/API flows. Tests readable and appropriately designed. Code throughout is readable, well-named and consistent. Error-handling patterns are used. |
| 8–9 | Three to four tests pass. Code generally readable, minor inconsistencies. |
| 6–7 | One or two tests present. Code readable but inconsistent. |
| 4–5 | Tests fail or are barely present. Noticeable readability issues. |
| 1–3 | No meaningful tests and significant code-quality issues. |
| 0 | No tests or no evidence of code quality. |

Deductions: **−1** consistent style violations or dead code. **−1** missing evidence of test output (`npm test` screenshot). The quantity and pass status of tests are judged in the band and not deducted a second time.

## B10. Repository, Deployment, Documentation and Reflection

Assesses GitHub repository quality, GitHub Pages deployment, README, evidence document and reflection.

| Marks | Descriptor |
|---|---|
| 10 | At least 10 meaningful commits. Deployment works on mobile and laptop. Comprehensive README. Complete evidence PDF, with written explanations and captioned screenshots. Reflection demonstrates genuine learning. |
| 8–9 | Repository and deployment work correctly; typically seven to nine meaningful commits. Documentation and evidence largely complete, only minor omissions. |
| 6–7 | Repository and deployment present; typically five to six meaningful commits, or documentation/evidence has noticeable gaps. |
| 4–5 | Significant weaknesses in repository, deployment or documentation; typically fewer than five meaningful commits or several major omissions. |
| 1–3 | Major requirements missing; documentation or evidence minimal, or repository/deployment substantially incomplete. |
| 0 | Repository, deployment, README and evidence absent. |

| Component | Marks |
|---|---|
| Repository and meaningful commit history | 2 |
| GitHub Pages deployment | 2 |
| README and setup documentation | 2 |
| Evidence PDF and required screenshots | 2 |
| Reflection and completeness of submission | 2 |

The components guide marking within the band. They do not add marks beyond the 10.

Deductions: **−1 each** missing README section among setup instructions, features, screenshots, deployed URL and reflection. **−1** missing reflection. **−1** `.gitignore` missing or `node_modules/` committed. **−1** evidence sections lack written explanations or unimplemented features are not explained. Commit-history and deployment issues are not deducted a second time.

---

# Part C. Five passes through the marking scheme

## Pass 1: where the minimum is not enough

Meeting only section 5 does not reach the top band. Build to the right-hand column.

| Topic | Minimum in section 5 | Needed for 10 |
|---|---|---|
| Reusable components | Three, each used in two or more places | Six or more, single responsibility, deliberate composition |
| Routes | Three | Four or more, including dynamic, protected and not-found, in a shared layout |
| Validation rules | Three | Four or more, with field-level messages and submit disabled when invalid |
| Tests | Five | Five or more, covering components and data flows |
| CRUD | One record type, four operations | Also immediate updates, confirmation, pre-filled edit, errors per operation, clear feedback |
| Login | Login, protection, logout | Also login validation, redirects, and a written security explanation |

## Pass 2: how marks are lost

Three deductions multiply, so one repeated mistake can be expensive: unlabelled inputs, clickable `<div>` elements and images without suitable `alt` text, at 1 mark each time. The README deduction also counts per missing section.

The largest single deductions are 3 marks each: an application that cannot be started from the README, and significant mobile layout problems.

## Pass 3: marks that depend on writing, not code

Working code alone does not earn these:

- Criterion 6: the token-storage choice and XSS risk must be explained.
- Criterion 7: server-state placement must be justified.
- Criterion 8: Lighthouse screenshots for two pages.
- Criterion 9: a screenshot of passing `npm test` output.
- Criterion 10: README, evidence PDF, captions and reflection.

Explanations should be drafted as each feature is built, while the reasons are fresh.

## Pass 4: details that are easy to miss

1. **`index.html` is not in the brief's ZIP lists**, but a Vite project cannot start without it. Leaving it out risks the 3-mark deduction in Criterion 1. Include it, along with `package-lock.json` and every `tsconfig` file the project uses.
2. **The commit hash cannot be inside the commit it describes.** Write `submission.txt` after the final commit, and add it to the ZIP only.
3. **The deployed site should be built from that same final commit**, because the marker may compare them.
4. **The JSON path must respect the base path** on GitHub Pages, and should be defined once (Criterion 2 deducts for duplication).
5. **The brief asks for the application itself to warn users** that changes may be lost on refresh, unless persistence is added. Documentation alone does not do this.
6. **A dialog's open or closed state belongs in local state.** Putting it in Zustand is the brief's own example of a deduction.
7. **`npm test` must finish by itself.** The taught script runs `vitest`, which watches for changes in a terminal. `vitest run` runs once and exits.
8. **Using Vitest adds a README duty:** document the tests and configuration.
9. **Two README items are required by section 9 but missing from the section 13 checklist:** instructions for running the application, and the explanation of the JSON data structure.
10. **Commits should show development over time.** Ten commits made in one go at the end would meet the number but not the wording.
11. **Section 8 of the evidence needs code screenshots**, while the PDF rules forbid large sections of source code. Use short, focused extracts.
12. **Errors must be shown per operation.** The simulated service needs a way to fail, so that each error state can be tested and photographed.

## Pass 5: open questions about the brief

1. **Section 14 is missing from this copy.** The front page sends readers to Section 14 about vivas and authenticity, but the numbering goes from 13 to an unnumbered "Plagiarism" heading to 15, and nothing there mentions vivas. The PDF's own properties say it was created on 31 December 2026, after the hand-out date, so it may not match the Blackboard original. Check the original's Section 14 before building.
2. **"Submit button appropriately disabled"** is open to interpretation. A disabled button with no explanation is poor usability, so the form also needs visible messages saying what is missing.
3. **"Meaningful" tests and "genuine learning"** are the marker's judgement. A checklist can reduce the risk but cannot guarantee 100.

---

# Part D. The 100/100 checklist

Tick an item only when there is evidence for it. Items marked (S) can only be done or confirmed by the student.

### Criterion 1
- [ ] Vite, React and TypeScript configured correctly; the build has no type errors
- [ ] Folders: `components/`, `pages/`, `services/`, `hooks/`, `types/`, `store/`
- [ ] Six or more reusable components, at least three used in two or more places
- [ ] Functional components, typed props, typed state, no inappropriate `any`
- [ ] No console errors or warnings on any page
- [ ] A fresh copy starts by following only the README

### Criterion 2
- [ ] JSON file in `public/` with ten or more records
- [ ] Every request goes through the service layer; none in UI components
- [ ] JSON path defined once
- [ ] Loading, success, error and empty states all visible
- [ ] Every asynchronous call handles failure

### Criterion 3
- [ ] Four or more routes: dynamic, protected and not-found, in a shared layout
- [ ] `<Link>` or `<NavLink>` for all internal navigation
- [ ] Every route works on GitHub Pages, including after a refresh

### Criterion 4
- [ ] Create, read, update and delete all work, and the interface updates at once
- [ ] Delete asks for confirmation; the edit form is pre-filled
- [ ] Each operation has its own error message and success feedback
- [ ] No dead ends, including after deleting or opening a missing record
- [ ] The application tells the user whether changes survive a refresh

### Criterion 5
- [ ] Every input controlled, including search, filters and login
- [ ] Four or more validation rules with field-level messages in clear language
- [ ] Errors appear at a sensible time, not before the user has typed
- [ ] Submit disabled when invalid; no `alert()`

### Criterion 6
- [ ] Login form with validation; no real passwords or keys
- [ ] Simulated token handled in one place
- [ ] Protected routes redirect visitors to login
- [ ] Logout clears state and redirects
- [ ] Token storage, XSS risk and the limits of client-side authentication explained in writing

### Criterion 7
- [ ] `useState` for local concerns, Zustand for shared client state
- [ ] Organised store, clearly named actions, no modal state in it
- [ ] No excessive prop drilling
- [ ] Server-state approach justified in writing

### Criterion 8
- [ ] No horizontal scrolling or overlap at 375 px; works well at 1280 px
- [ ] Semantic HTML, ARIA only where needed, visible keyboard focus
- [ ] Every input has a `<label>`, every action is a `<button>`, every image has suitable `alt`
- [ ] Whole application usable by keyboard alone
- [ ] (S) Lighthouse, Mobile preset, on Home and one List page, accessibility 90 or more, screenshots saved

### Criterion 9
- [ ] Five or more meaningful tests with React Testing Library, covering components and data flows
- [ ] `npm test` passes and exits by itself
- [ ] No dead code, consistent style
- [ ] (S) Screenshot of passing `npm test` output

### Criterion 10
- [ ] Ten or more meaningful commits spread over the work, none called "update", "fix", "more" or "final"
- [ ] `.gitignore` excludes `node_modules/` and build output
- [ ] Repository public or shared with the module team
- [ ] Deployed to GitHub Pages with the correct base path, loads without errors
- [ ] README: setup, running, features, screenshots, JSON structure, deployed URL, reflection, and tests and configuration if Vitest is used
- [ ] Evidence PDF: cover page and 14 sections, each with an explanation, captioned screenshots, under 10 MB
- [ ] Anything unimplemented is identified and explained
- [ ] (S) Reflection of 250 to 400 words, in the student's own words, covering all five points
- [ ] (S) Cover page details: name, student ID, submission date

### Final submission
- [ ] `submission.txt` has the repository URL, deployed URL and full commit hash
- [ ] Deployed site matches that commit
- [ ] ZIP follows the required structure, includes `index.html`, excludes `node_modules/`
- [ ] A copy unzipped to a new folder installs, runs and passes its tests
- [ ] No real secrets or passwords
- [ ] (S) Uploaded to Blackboard before 1:00 pm on 7 January 2027
